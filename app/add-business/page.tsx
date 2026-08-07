"use client"

import { FormEvent, useState } from "react"

export default function AddBusinessPage() {
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setMessage("")

    const form = event.currentTarget
    const formData = new FormData(form)

    const data = {
      name: String(formData.get("name") || ""),
      type: String(formData.get("type") || ""),
      city: String(formData.get("city") || ""),
      address: String(formData.get("address") || ""),
      phone: String(formData.get("phone") || ""),
      description: String(formData.get("description") || ""),
    }

    try {
      const response = await fetch("/api/businesses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        setMessage(result.message || "Xatolik yuz berdi")
        return
      }

      setMessage("Biznes ma’lumotlari muvaffaqiyatli yuborildi!")
      form.reset()
    } catch {
      setMessage("Server bilan bog‘lanishda xatolik yuz berdi")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background px-4 py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold">Biznesingizni qo‘shing</h1>

        <p className="mt-4 text-muted-foreground">
          Restoran, fast food, kafe yoki do‘koningiz ma’lumotlarini kiriting.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block font-medium">
              Biznes nomi
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Masalan: Osh Markazi"
              required
              className="w-full rounded-lg border bg-background px-4 py-3"
            />
          </div>

          <div>
            <label htmlFor="type" className="mb-2 block font-medium">
              Biznes turi
            </label>
            <select
              id="type"
              name="type"
              required
              className="w-full rounded-lg border bg-background px-4 py-3"
            >
              <option value="">Tanlang</option>
              <option value="restaurant">Restoran</option>
              <option value="fast-food">Fast food</option>
              <option value="cafe">Kafe</option>
              <option value="shop">Do‘kon</option>
            </select>
          </div>

          <div>
            <label htmlFor="city" className="mb-2 block font-medium">
              Shahar yoki tuman
            </label>
            <input
              id="city"
              name="city"
              type="text"
              placeholder="Masalan: Toshkent shahri"
              required
              className="w-full rounded-lg border bg-background px-4 py-3"
            />
          </div>

          <div>
            <label htmlFor="address" className="mb-2 block font-medium">
              Manzil
            </label>
            <input
              id="address"
              name="address"
              type="text"
              placeholder="Ko‘cha va uy raqami"
              required
              className="w-full rounded-lg border bg-background px-4 py-3"
            />
          </div>

          <div>
            <label htmlFor="phone" className="mb-2 block font-medium">
              Telefon raqami
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+998 90 123 45 67"
              required
              className="w-full rounded-lg border bg-background px-4 py-3"
            />
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block font-medium">
              Biznes haqida
            </label>
            <textarea
              id="description"
              name="description"
              rows={5}
              placeholder="Biznesingiz haqida qisqacha yozing"
              required
              className="w-full rounded-lg border bg-background px-4 py-3"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-brand px-6 py-3 font-semibold text-brand-foreground hover:bg-brand/90 disabled:opacity-60"
          >
            {loading ? "Yuborilmoqda..." : "Biznesni yuborish"}
          </button>

          {message && (
            <p className="rounded-lg border p-4 text-center">{message}</p>
          )}
        </form>
      </div>
    </main>
  )
}
0

