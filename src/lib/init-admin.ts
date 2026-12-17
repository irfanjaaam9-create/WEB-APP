import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

/**
 * Creates the first admin account on a fresh database.
 *
 * Credentials come ONLY from the ADMIN_EMAIL and ADMIN_PASSWORD environment
 * variables. There is deliberately no built-in default password: a password
 * written in source code can be read by anyone who sees the code.
 * If an admin already exists, nothing happens.
 */
export async function ensureAdminExists(): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD?.trim();

  try {
    await connectDB();

    const existing = await User.findOne({ role: 'admin' }).lean();
    if (existing) return;

    if (!email || !password || password.length < 12) {
      console.warn('[init-admin] No admin exists. Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters) to create one.');
      return;
    }

    await User.create({ email, password, name: 'Admin', role: 'admin' });
    console.info(`[init-admin] Admin created for ${email}. Remove ADMIN_PASSWORD from the environment after first login.`);
  } catch (err) {
    console.error('[init-admin] Failed to check or create admin user:', err);
    throw err;
  }
}
