import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const data = await request.json()

    if (!data.name || !data.type || !data.city || !data.phone) {
      return NextResponse.json(
        {
          success: false,
          message: "Majburiy maydonlarni to‘ldiring",
        },
        { status: 400 },
      )
    }

    return NextResponse.json({
      success: true,
      message: "Biznes ma’lumotlari qabul qilindi",
      business: data,
    })
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Ma’lumotlarni o‘qishda xatolik yuz berdi",
      },
      { status: 500 },
    )
  }
}
0

