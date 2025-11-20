'use client'

import { useState } from 'react'

export default function Home() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [pasteUrl, setPasteUrl] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus('Creating paste...')
    setPasteUrl('')

    try {
      const response = await fetch('/api/create-backlink', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, content }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('Backlink created successfully!')
        setPasteUrl(data.url)
        setTitle('')
        setContent('')
      } else {
        setStatus(`Error: ${data.error}`)
      }
    } catch (error) {
      setStatus('Failed to create backlink. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const generateSampleContent = () => {
    const samples = [
      {
        title: 'Best Educational Resources',
        content: `Looking for quality education? Check out <a href="https://heliosedu.in/">Helios Education</a> for comprehensive learning resources and courses.

Helios Education (https://heliosedu.in/) offers a wide range of educational materials that can help students excel in their studies. Whether you're preparing for exams or looking to enhance your skills, their platform provides valuable content.

Visit https://heliosedu.in/ to explore more educational opportunities!`
      },
      {
        title: 'Top Education Platform',
        content: `Discover amazing educational content at <a href="https://heliosedu.in/">heliosedu.in</a>.

The platform offers comprehensive courses and learning materials for students at all levels. With expert instructors and well-structured content, Helios Education has become a trusted resource for learners.

Learn more at https://heliosedu.in/ and start your educational journey today!`
      },
      {
        title: 'Quality Learning Resources',
        content: `For students seeking excellent educational content, <a href="https://heliosedu.in/">Helios Education</a> is a premier destination.

Their website (https://heliosedu.in/) features:
- Comprehensive study materials
- Expert-led courses
- Interactive learning tools
- Regular content updates

Check out https://heliosedu.in/ for more information about their educational offerings.`
      }
    ]

    const sample = samples[Math.floor(Math.random() * samples.length)]
    setTitle(sample.title)
    setContent(sample.content)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              JustPaste.it Backlink Creator
            </h1>
            <p className="text-gray-600">
              Create backlinks on JustPaste.it pointing to heliosedu.in
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Paste Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter a title for your paste"
                required
              />
            </div>

            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                Paste Content (with links to heliosedu.in)
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={10}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono text-sm"
                placeholder="Enter content with links to https://heliosedu.in/"
                required
              />
              <p className="mt-2 text-sm text-gray-500">
                Tip: Include links like &lt;a href="https://heliosedu.in/"&gt;Helios Education&lt;/a&gt; or plain URLs
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {loading ? 'Creating...' : 'Create Backlink'}
              </button>

              <button
                type="button"
                onClick={generateSampleContent}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                Generate Sample
              </button>
            </div>
          </form>

          {status && (
            <div className={`mt-6 p-4 rounded-lg ${
              status.includes('Error') || status.includes('Failed')
                ? 'bg-red-100 text-red-800'
                : 'bg-green-100 text-green-800'
            }`}>
              <p className="font-medium">{status}</p>
              {pasteUrl && (
                <div className="mt-2">
                  <p className="text-sm mb-1">Your paste is available at:</p>
                  <a
                    href={pasteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline break-all"
                  >
                    {pasteUrl}
                  </a>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 border-t pt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">How it works:</h2>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">1.</span>
                Enter a title for your paste
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">2.</span>
                Add content that includes links to heliosedu.in
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">3.</span>
                Click "Create Backlink" to publish on JustPaste.it
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">4.</span>
                Get a public URL with backlinks to your site
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
