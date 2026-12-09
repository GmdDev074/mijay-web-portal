import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, Link } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { useContentStore } from '@/store/contentStore'
import { formatPKR, pakistaniPhoneValid, PROVINCES, whatsappUrl } from '@/lib/format'
import { usePageMeta } from '@/hooks/usePageMeta'

const schema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  phone: z.string().refine(pakistaniPhoneValid, 'Enter a valid Pakistani mobile (e.g. 03XX XXXXXXX)'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  address: z.string().min(8, 'Enter a complete address'),
  city: z.string().min(2, 'Enter city'),
  province: z.string().min(2, 'Select province'),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export function CheckoutPage() {
  usePageMeta('Checkout | OurFootwear', 'Guest checkout with Cash on Delivery via WhatsApp.')
  const items = useCartStore((s) => s.items)
  const subtotal = useCartStore((s) => s.subtotal)
  const settings = useContentStore((s) => s.content!.settings)
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const total = subtotal()
  const delivery = total >= settings.freeDeliveryAmount ? 0 : settings.deliveryFee
  const grand = total + delivery

  if (!items.length) {
    return (
      <div className="px-4 py-20 text-center">
        <p>Your bag is empty.</p>
        <Link to="/collection/all" className="mt-4 inline-block text-wine underline">Shop now</Link>
      </div>
    )
  }

  const onSubmit = (data: FormData) => {
    const lines = items
      .map(
        (i) =>
          `• ${i.name} | ${i.color} | EU ${i.size} | x${i.qty} | ${formatPKR(i.price * i.qty)}`,
      )
      .join('\n')
    const msg = `*New OurFootwear Order (COD)*\n\n${lines}\n\nSubtotal: ${formatPKR(total)}\nDelivery: ${delivery ? formatPKR(delivery) : 'Free'}\n*Total: ${formatPKR(grand)}*\n\n*Customer*\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || '—'}\nAddress: ${data.address}\nCity: ${data.city}\nProvince: ${data.province}\nNotes: ${data.notes || '—'}`
    const url = whatsappUrl(settings.whatsapp, msg)
    window.open(url, '_blank')
    navigate('/order-confirm', { state: { whatsappUrl: url } })
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-3 py-8 sm:px-4 lg:grid-cols-5">
      <form className="space-y-4 lg:col-span-3" onSubmit={handleSubmit(onSubmit)} noValidate>
        <h1 className="font-display text-3xl">Checkout</h1>
        <p className="text-sm text-espresso/70">Guest checkout · Cash on Delivery</p>

        {(
          [
            ['name', 'Full name', 'text'],
            ['phone', 'Phone (03XX XXXXXXX)', 'tel'],
            ['email', 'Email (optional)', 'email'],
            ['address', 'Address', 'text'],
            ['city', 'City', 'text'],
          ] as const
        ).map(([name, label, type]) => (
          <div key={name}>
            <label className="mb-1 block text-sm font-medium" htmlFor={name}>
              {label}
            </label>
            <input
              id={name}
              type={type}
              className="h-12 w-full border border-sand bg-ivory px-3"
              {...register(name)}
            />
            {errors[name] && (
              <p className="mt-1 text-xs text-wine">{errors[name]?.message}</p>
            )}
          </div>
        ))}

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="province">
            Province
          </label>
          <select id="province" className="h-12 w-full border border-sand bg-ivory px-3" {...register('province')}>
            <option value="">Select</option>
            {PROVINCES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {errors.province && <p className="mt-1 text-xs text-wine">{errors.province.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="notes">
            Order notes
          </label>
          <textarea id="notes" rows={3} className="w-full border border-sand bg-ivory px-3 py-2" {...register('notes')} />
        </div>

        <div className="rounded border border-sand p-4 text-sm">
          <p className="font-semibold">Payment</p>
          <p className="mt-1 text-espresso/70">Cash on Delivery — check your parcel before paying.</p>
        </div>

        <button type="submit" className="h-12 w-full bg-wine text-sm font-medium text-ivory hover:bg-wine-dark">
          Place Order on WhatsApp
        </button>
      </form>

      <aside className="h-fit border border-sand p-4 lg:col-span-2">
        <h2 className="font-display text-xl">Order summary</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((i) => (
            <li key={`${i.productId}-${i.color}-${i.size}`} className="flex justify-between gap-2">
              <span className="text-espresso/80">
                {i.name} × {i.qty}
              </span>
              <span>{formatPKR(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-1 border-t border-sand pt-3 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatPKR(total)}</span></div>
          <div className="flex justify-between"><span>Delivery</span><span>{delivery ? formatPKR(delivery) : 'Free'}</span></div>
          <div className="flex justify-between font-semibold"><span>Total</span><span>{formatPKR(grand)}</span></div>
        </div>
      </aside>
    </div>
  )
}
