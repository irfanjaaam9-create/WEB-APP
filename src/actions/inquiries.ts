'use server';

import { revalidatePath } from 'next/cache';
import { after } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Inquiry from '@/models/Inquiry';
import { requireAdminSession } from '@/lib/session';
import { z } from 'zod';

const optional = (max = 200) => z.string().trim().max(max).optional().default('');

const InquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: optional(60),
  company: optional(),
  productRef: optional(),
  country: optional(80),
  machineryType: optional(),
  requiredService: optional(),
  projectStage: optional(),
  supplierName: optional(),
  depositPaid: optional(10),
  balancePending: optional(10),
  shipmentDate: optional(40),
  budget: optional(80),
  source: optional(80),
  message: z.string().trim().min(10, 'Please describe your requirement (at least 10 characters)').max(5000),
});

const ALLOWED_ATTACHMENT = /\.(pdf|jpe?g|png|webp|heic|docx?|xlsx?|dwg|dxf|zip)$/i;
const MAX_ATTACHMENT = 8 * 1024 * 1024;

/**
 * Public inquiry submission. Accepts FormData (contact page, with optional file)
 * or a plain object (quick forms). Every field the form shows is saved.
 */
export async function submitInquiry(input: FormData | Record<string, unknown>) {
  try {
    const isForm = typeof FormData !== 'undefined' && input instanceof FormData;
    const get = (key: string) => {
      const value = isForm ? (input as FormData).get(key) : (input as Record<string, unknown>)[key];
      return typeof value === 'string' ? value : undefined;
    };

    // Honeypot: real visitors never fill this hidden field.
    if (get('website')) return { success: true };

    const validatedData = InquirySchema.parse({
      fullName: get('fullName'),
      email: get('email'),
      phone: get('phone') || get('whatsappNumber') || get('whatsapp'),
      company: get('company'),
      productRef: get('productRef'),
      country: get('country'),
      machineryType: get('machineryType'),
      requiredService: get('requiredService'),
      projectStage: get('projectStage'),
      supplierName: get('supplierName'),
      depositPaid: get('depositPaid'),
      balancePending: get('balancePending'),
      shipmentDate: get('shipmentDate'),
      budget: get('budget'),
      source: get('source'),
      message: get('message'),
    });

    let attachmentUrl = '';
    let attachmentName = '';
    const file = isForm ? (input as FormData).get('fileUpload') : null;
    if (file && typeof file === 'object' && 'arrayBuffer' in file && (file as File).size > 0) {
      const f = file as File;
      if (f.size > MAX_ATTACHMENT) return { success: false, error: 'Attachment must be smaller than 8 MB.' };
      if (!ALLOWED_ATTACHMENT.test(f.name)) return { success: false, error: 'Attachment type not supported. Please send PDF, image, Word, Excel, DWG/DXF or ZIP.' };
      try {
        const { uploadInquiryAttachment } = await import('@/lib/cloudinary');
        const uploaded = await uploadInquiryAttachment(Buffer.from(await f.arrayBuffer()), f.name);
        attachmentUrl = uploaded.url;
        attachmentName = f.name;
      } catch (err) {
        console.error('[inquiry] attachment upload failed', err);
        attachmentName = `${f.name} (upload failed, ask the buyer to email it)`;
      }
    }

    await connectDB();
    const created = await Inquiry.create({ ...validatedData, attachmentUrl, attachmentName });

    // Email the team and acknowledge the buyer after the response is sent, so a
    // slow or failing mail server never blocks or breaks the submission.
    after(async () => {
      const { notifyTeam, acknowledgeBuyer } = await import('@/lib/enquiry-emails');
      const enquiry = { ...validatedData, id: String(created._id), attachmentUrl, attachmentName };
      try {
        await notifyTeam(enquiry);
      } catch (err) {
        console.error('[inquiry] team alert failed', err);
      }
      try {
        // One acknowledgement per address per 10 minutes, so the form cannot be used to flood an inbox.
        const recent = await Inquiry.countDocuments({ email: validatedData.email, createdAt: { $gte: new Date(Date.now() - 10 * 60 * 1000) } });
        if (recent <= 1) await acknowledgeBuyer(enquiry);
      } catch (err) {
        console.error('[inquiry] buyer acknowledgement failed', err);
      }
    });

    revalidatePath('/admin/inquiries');
    revalidatePath('/admin/leads');
    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.issues[0]?.message || 'Invalid inquiry data' };
    }
    console.error('[inquiry] submit failed', error);
    return { success: false, error: 'We could not send your message just now. Please email us directly.' };
  }
}

export async function updateInquiryStatus(id, status, payload = {}) {
  try {
    await requireAdminSession(payload);
    await connectDB();
    await Inquiry.findByIdAndUpdate(id, { status });
    revalidatePath('/admin/inquiries');
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message || 'Unable to update inquiry status' };
  }
}

export async function deleteInquiry(id, payload = {}) {
  try {
    await requireAdminSession(payload);
    await connectDB();
    await Inquiry.findByIdAndDelete(id);
    revalidatePath('/admin/inquiries');
    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unable to delete inquiry' };
  }
}
