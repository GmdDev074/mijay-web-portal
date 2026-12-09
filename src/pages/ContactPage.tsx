import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useContentStore } from '@/store/contentStore'
import { pakistaniPhoneValid, whatsappUrl } from '@/lib/format'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useUiStore } from '@/store/uiStore'

const schema = z.object({
  name: z.string().min(2, 'Enter your name'),
  phone: z.string().refine(pakistaniPhoneValid, 'Valid Pakistani mobile required'),
  message: z.string().min(10, 'Please write a short message'),
})

type FormData = z.infer<typeof schema>

export function ContactPage() {
  usePageMeta('Contact | OurFootwear', 'Message OurFootwear — virtual store, Pakistan-wide delivery.')
  const settings = useContentStore((s) => s.content!.settings)
  const showToast = useUiStore((s) => s.showToast)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = (data: FormData) => {
    const msg = `Hi OurFootwear!\nName: ${data.name}\nPhone: ${data.phone}\n\n${data.message}`
    window.open(whatsappUrl(settings.whatsapp, msg), '_blank')
    showToast('Opening WhatsApp…')
    reset()
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-10 lg:grid-cols-2">
      <div>
        <h1 className="font-display text-4xl">Contact</h1>
        <p className="mt-3 text-sm text-espresso/70">We reply on WhatsApp during business hours.</p>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div>
            <label htmlFor="cname" className="mb-1 block text-sm font-medium">Name</label>
            <input id="cname" className="h-12 w-full border border-sand px-3" {...register('name')} />
            {errors.name && <p className="mt-1 text-xs text-wine">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="cphone" className="mb-1 block text-sm font-medium">Phone</label>
            <input id="cphone" className="h-12 w-full border border-sand px-3" {...register('phone')} />
            {errors.phone && <p className="mt-1 text-xs text-wine">{errors.phone.message}</p>}
          </div>
          <div>
            <label htmlFor="cmsg" className="mb-1 block text-sm font-medium">Message</label>
            <textarea id="cmsg" rows={4} className="w-full border border-sand px-3 py-2" {...register('message')} />
            {errors.message && <p className="mt-1 text-xs text-wine">{errors.message.message}</p>}
          </div>
          <button type="submit" className="h-12 w-full bg-wine text-ivory hover:bg-wine-dark">
            Send via WhatsApp
          </button>
        </form>
      </div>
      <div className="space-y-4">
        <div className="border border-sand bg-sand/40 p-5">
          <h2 className="font-display text-xl">Virtual Store</h2>
          <p className="mt-2 text-sm text-espresso/80">
            Pakistan-wide delivery. No street storefront — shop online, delivered to your door.
          </p>
        </div>
        <div className="border border-sand p-5 text-sm space-y-2">
          <p><strong>Email:</strong> <a className="text-wine" href={`mailto:${settings.email}`}>{settings.email}</a></p>
          <p><strong>Phone:</strong> {settings.phone}</p>
          <p><strong>WhatsApp:</strong> +{settings.whatsapp}</p>
          <p><strong>Hours:</strong> Mon–Sat, 11:00 AM – 8:00 PM PKT</p>
        </div>
      </div>
    </div>
  )
}
