import { Router } from 'express';
import mongoose from 'mongoose';
import Application from '../models/Application.js';

const router = Router();
const allowedStatuses = ['Applied', 'Interview', 'Offer', 'Rejected'];

function validateInput(body, partial = false) {
  const errors = {};
  if (!partial || body.company !== undefined) {
    if (typeof body.company !== 'string' || !body.company.trim()) errors.company = 'Company is required.';
    else if (body.company.trim().length > 80) errors.company = 'Company must be 80 characters or fewer.';
  }
  if (!partial || body.role !== undefined) {
    if (typeof body.role !== 'string' || !body.role.trim()) errors.role = 'Role is required.';
    else if (body.role.trim().length > 100) errors.role = 'Role must be 100 characters or fewer.';
  }
  if (body.status !== undefined && !allowedStatuses.includes(body.status)) errors.status = 'Choose a valid status.';
  if (body.location !== undefined && (typeof body.location !== 'string' || body.location.length > 100)) errors.location = 'Location must be 100 characters or fewer.';
  if (body.notes !== undefined && (typeof body.notes !== 'string' || body.notes.length > 1000)) errors.notes = 'Notes must be 1000 characters or fewer.';
  if (body.dateApplied !== undefined && Number.isNaN(Date.parse(body.dateApplied))) errors.dateApplied = 'Enter a valid application date.';
  return errors;
}

router.get('/', async (req, res, next) => {
  try {
    const { status, q } = req.query;
    const filter = {};
    if (status && allowedStatuses.includes(status)) filter.status = status;
    if (q?.trim()) {
      const escaped = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [{ company: new RegExp(escaped, 'i') }, { role: new RegExp(escaped, 'i') }];
    }
    res.json(await Application.find(filter).sort({ dateApplied: -1, createdAt: -1 }).lean());
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const errors = validateInput(req.body);
    if (Object.keys(errors).length) return res.status(400).json({ message: 'Please check the highlighted fields.', errors });
    const application = await Application.create(req.body);
    res.status(201).json(application);
  } catch (error) { next(error); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application id.' });
    const errors = validateInput(req.body, true);
    if (Object.keys(errors).length) return res.status(400).json({ message: 'Please check the highlighted fields.', errors });
    const fields = ['company', 'role', 'status', 'location', 'dateApplied', 'notes'];
    const update = Object.fromEntries(fields.filter((key) => req.body[key] !== undefined).map((key) => [key, req.body[key]]));
    const application = await Application.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json(application);
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid application id.' });
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json({ message: 'Application deleted.' });
  } catch (error) { next(error); }
});

export default router;
