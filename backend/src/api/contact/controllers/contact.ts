import type { Core } from '@strapi/strapi';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  async submit(ctx: any) {
    const { name, email, message } = ctx.request.body || {};

    if (!name || typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
      return ctx.badRequest('Name must be between 2 and 80 characters.');
    }

    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
      return ctx.badRequest('A valid email is required.');
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 1000) {
      return ctx.badRequest('Message must be between 10 and 1000 characters.');
    }

    const created = await strapi.entityService.create('api::contact-message.contact-message', {
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message.trim(),
        source: 'portfolio',
      },
    });

    ctx.send({
      success: true,
      id: created.id,
      message: 'Message received. We will get back to you soon.',
    });
  },
};
