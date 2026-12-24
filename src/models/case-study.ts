import { Schema, model, models, type InferSchemaType } from 'mongoose';
import { caseStudyStatuses } from '@/lib/case-study-schema';

const metricSchema = new Schema(
    {
        value: { type: String, required: true, trim: true, maxlength: 24 },
        label: { type: String, required: true, trim: true, maxlength: 60 },
    },
    { _id: false },
);

const caseStudySchema = new Schema(
    {
        title: { type: String, required: true, trim: true, maxlength: 160 },
        slug: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            unique: true,
        },
        client: { type: String, required: true, trim: true, maxlength: 120 },
        industry: { type: String, trim: true, maxlength: 120, default: '' },
        year: { type: String, trim: true, maxlength: 20, default: '' },
        summary: { type: String, trim: true, maxlength: 300, default: '' },
        coverImage: { type: String, trim: true, default: '' },
        metrics: { type: [metricSchema], default: [] },
        content: { type: String, required: true },
        status: {
            type: String,
            enum: caseStudyStatuses,
            default: 'draft',
            index: true,
        },
        /** Set the first time it is published; kept if it is later unpublished. */
        publishedAt: { type: Date, default: null },
        seoTitle: { type: String, trim: true, maxlength: 70, default: '' },
        seoDescription: { type: String, trim: true, maxlength: 200, default: '' },
    },
    { timestamps: true },
);

export type CaseStudyDocument = InferSchemaType<typeof caseStudySchema>;

export const CaseStudyModel =
    models.CaseStudy ?? model('CaseStudy', caseStudySchema);
