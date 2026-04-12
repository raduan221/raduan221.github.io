import { factories } from '@strapi/strapi';

const emailRegex =
  /^(?=.{1,254}$)(?=.{1,64}@)[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

export default factories.createCoreController('api::contact-message.contact-message', ({ strapi }) => ({
  async submit(ctx: any) {
    const { name, email, message } = ctx.request.body ?? {};
    const normalizedName = typeof name === 'string' ? name.trim() : '';
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const normalizedMessage = typeof message === 'string' ? message.trim() : '';

    if (!normalizedName || normalizedName.length < 2 || normalizedName.length > 80) {
      return ctx.badRequest('Name must be between 2 and 80 characters.');
    }

    if (!normalizedEmail || !emailRegex.test(normalizedEmail)) {
      return ctx.badRequest('A valid email is required.');
    }

    if (!normalizedMessage || normalizedMessage.length < 10 || normalizedMessage.length > 1000) {
      return ctx.badRequest('Message must be between 10 and 1000 characters.');
    }

    const created = (await strapi.entityService.create('api::contact-message.contact-message', {
      data: {
        name: normalizedName,
        email: normalizedEmail,
        message: normalizedMessage,
        source: 'portfolio',
      },
    })) as { id: number | string };

    ctx.body = {
      success: true,
      id: created.id,
      message: 'Message received. We will get back to you soon.',
    };
  },
}));
