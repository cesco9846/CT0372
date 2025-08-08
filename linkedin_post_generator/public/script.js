document.getElementById('post-form').addEventListener('submit', async (event) => {
  event.preventDefault();

  const topic = document.getElementById('topic').value;
  const tone = document.getElementById('tone').value;
  const audience = document.getElementById('audience').value;

  const resultContainer = document.getElementById('result-container');
  const resultElement = document.getElementById('result');

  resultContainer.style.display = 'none';

  try {
    const response = await fetch('/api/generate-post', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ topic, tone, audience }),
    });

    const data = await response.json();

    if (data.success) {
      // In a real scenario, the backend would return the generated post.
      // For now, we'll just display a success message.
      // If the n8n webhook is not configured, the backend will return a specific message.
      resultElement.textContent = data.message || JSON.stringify(data, null, 2);
    } else {
      resultElement.textContent = `Error: ${data.message}`;
    }
  } catch (error) {
    resultElement.textContent = `Error: ${error.message}`;
  }

  resultContainer.style.display = 'block';
});
