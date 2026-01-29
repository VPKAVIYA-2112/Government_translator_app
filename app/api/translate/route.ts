export async function POST(request: Request) {
  try {
    const { text } = await request.json()

    if (!text || typeof text !== "string") {
      return Response.json(
        { error: "Invalid input text" },
        { status: 400 }
      )
    }

    const url =
      "https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(text) +
      "&langpair=en|hi"

    const response = await fetch(url)

    const data = await response.json()

    if (!data?.responseData?.translatedText) {
      throw new Error("Translation failed")
    }

    return Response.json({
      translation: data.responseData.translatedText
    })

  } catch (error) {
    console.error("Translation error:", error)

    return Response.json(
      { error: "Translation failed. Please try again." },
      { status: 500 }
    )
  }
}
