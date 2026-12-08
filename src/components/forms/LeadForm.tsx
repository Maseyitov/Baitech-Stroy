import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'

const schema = z.object({
  name: z.string().trim().min(2, 'Укажите имя'),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, '').length >= 9, 'Укажите номер полностью'),
  comment: z.string().trim().max(500, 'Не больше 500 символов').optional(),
  consent: z.boolean().refine((v) => v, 'Нужно согласие на обработку данных'),
})

export type LeadValues = z.infer<typeof schema>

type Props = {
  /** Тема заявки: «Просмотр Арча Хаус», «Квартира 25А»... Уходит вместе с формой */
  subject?: string
  submitLabel?: string
  withComment?: boolean
  /** Тёмный фон — светлые поля */
  dark?: boolean
  className?: string
}

/**
 * Форма заявки: имя, телефон, комментарий, согласие.
 * Сервера пока нет — отправка имитируется. Подключить отправку: функция send ниже
 * (например, Telegram-бот или почтовый сервис).
 */
async function send(values: LeadValues & { subject?: string }) {
  await new Promise((r) => setTimeout(r, 700))
  if (import.meta.env.DEV) console.info('Заявка (демо):', values)
}

export default function LeadForm({ subject, submitLabel = 'Отправить', withComment, dark, className }: Props) {
  const [done, setDone] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadValues>({ resolver: zodResolver(schema), defaultValues: { name: '', phone: '+996 ', comment: '', consent: false } })

  const onSubmit = async (values: LeadValues) => {
    await send({ ...values, subject })
    setDone(true)
    reset()
  }

  const field = cn(
    'w-full border-b bg-transparent py-3 text-[14px] outline-none transition-colors',
    dark ? 'border-white/30 text-white placeholder:text-white/50 focus:border-white' : 'border-navy/25 placeholder:text-muted focus:border-navy',
  )
  const error = 'mt-1 text-[11px] text-red-500'

  return (
    <div className={cn('relative', className)}>
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col items-start gap-4 py-6" role="status">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-green text-white">
              <Check size={22} />
            </span>
            <p className="font-display text-[22px] font-light">Спасибо! Заявка принята</p>
            <p className={cn('text-[13px]', dark ? 'text-white/70' : 'text-muted')}>Менеджер свяжется с вами в течение 15 минут в рабочее время.</p>
            <button type="button" onClick={() => setDone(false)} className="text-[12px] underline underline-offset-4 hover:text-green">
              Отправить ещё одну заявку
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
            <label>
              <span className="sr-only">Имя</span>
              <input {...register('name')} placeholder="Имя" autoComplete="name" className={field} aria-invalid={!!errors.name} />
              {errors.name && <p className={error}>{errors.name.message}</p>}
            </label>
            <label>
              <span className="sr-only">Телефон</span>
              <input {...register('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+996 ___ ___ ___" className={field} aria-invalid={!!errors.phone} />
              {errors.phone && <p className={error}>{errors.phone.message}</p>}
            </label>
            {withComment && (
              <label>
                <span className="sr-only">Комментарий</span>
                <textarea {...register('comment')} rows={3} placeholder="Комментарий" className={cn(field, 'resize-none')} />
                {errors.comment && <p className={error}>{errors.comment.message}</p>}
              </label>
            )}
            <label className={cn('flex cursor-pointer items-start gap-2.5 text-[11px] leading-snug', dark ? 'text-white/70' : 'text-muted')}>
              <input type="checkbox" {...register('consent')} className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-green)]" />
              <span>Согласен на обработку персональных данных и получение звонка от менеджера</span>
            </label>
            {errors.consent && <p className={cn(error, '-mt-2')}>{errors.consent.message}</p>}
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                'mt-2 self-start rounded-full px-10 py-3.5 text-[13px] font-medium transition-colors disabled:opacity-60',
                dark ? 'bg-white text-navy hover:bg-green hover:text-white' : 'bg-navy text-white hover:bg-green',
              )}
            >
              {isSubmitting ? 'Отправляем…' : submitLabel}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
