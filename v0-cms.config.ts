import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    events: defineCollection({
      label: 'Wedding events',
      titleField: 'titleEn',
      schema: z.object({
        titleEn: fields.text(),
        titleMy: fields.text(),
        eyebrowEn: fields.text(),
        eyebrowMy: fields.text(),
        namesEn: fields.text(),
        namesMy: fields.text(),
        descriptionEn: fields.textarea(),
        descriptionMy: fields.textarea(),
        dateEn: fields.text(),
        dateMy: fields.text(),
        timeEn: fields.text(),
        timeMy: fields.text(),
        monasteryEn: fields.text(),
        monasteryMy: fields.text(),
        addressEn: fields.textarea(),
        addressMy: fields.textarea(),
        mapUrl: z.string().default(''),
        heroImage: fields.image(),
        galleryImageOne: fields.image(),
        galleryImageTwo: fields.image(),
      }),
    }),
  },
})
