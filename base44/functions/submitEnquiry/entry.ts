import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();
    const { name, email, phone, product_type, quantity, message } = body;

    if (!name || !email || !product_type || !quantity) {
      return Response.json({ success: false, error: 'Name, email, product type, and quantity are required.' }, { status: 400 });
    }

    // Save enquiry to database
    const enquiry = await base44.asServiceRole.entities.Enquiry.create({
      name,
      email,
      phone: phone || '',
      product_type,
      quantity,
      message: message || '',
    });

    // Notify admin via email
    const adminUsers = await base44.asServiceRole.entities.User.list('-created_date', 100);
    const admins = adminUsers.filter(u => u.role === 'admin');
    const adminEmails = admins.map(u => u.email).filter(Boolean);

    if (adminEmails.length > 0) {
      await base44.asServiceRole.integrations.Core.SendEmail({
        to: adminEmails[0],
        subject: `New Enquiry from ${name} — ${product_type}`,
        body: [
          `New enquiry received on tapcard:`,
          ``,
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || 'N/A'}`,
          `Product: ${product_type}`,
          `Quantity: ${quantity}`,
          `Message: ${message || 'None'}`,
          ``,
          `View all enquiries in your admin dashboard.`,
        ].join('\n'),
      });
    }

    return Response.json({ success: true, id: enquiry.id });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
});