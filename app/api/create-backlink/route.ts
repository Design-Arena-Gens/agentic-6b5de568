import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { title, content } = await request.json()

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      )
    }

    // Create HTML content for JustPaste.it
    const htmlContent = `<!DOCTYPE html>
<html>
<head>
    <title>${title}</title>
    <meta name="description" content="Educational resources and information">
</head>
<body>
    <h1>${title}</h1>
    <div>${content}</div>
    <hr>
    <p><small>Visit <a href="https://heliosedu.in/">Helios Education</a> for more educational content.</small></p>
</body>
</html>`

    // Make request to JustPaste.it API
    const response = await fetch('https://justpaste.it/api/v1/paste', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: title,
        body: htmlContent,
        format: 'html',
      }),
    })

    if (!response.ok) {
      // If API fails, try alternative method with form data
      const formData = new FormData()
      formData.append('title', title)
      formData.append('body', content)

      const altResponse = await fetch('https://justpaste.it/create', {
        method: 'POST',
        body: formData,
      })

      if (altResponse.ok) {
        // Extract URL from response
        const responseUrl = altResponse.url
        return NextResponse.json({
          success: true,
          url: responseUrl,
          message: 'Backlink created successfully',
        })
      }

      throw new Error('Failed to create paste on JustPaste.it')
    }

    const data = await response.json()
    const pasteUrl = data.url || data.link || `https://justpaste.it/${data.id}`

    return NextResponse.json({
      success: true,
      url: pasteUrl,
      message: 'Backlink created successfully',
    })
  } catch (error) {
    console.error('Error creating backlink:', error)
    return NextResponse.json(
      {
        error: 'Failed to create backlink. JustPaste.it may require manual submission.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
