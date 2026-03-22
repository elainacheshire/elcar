document.getElementById('videoForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const girlName = document.getElementById('girlName').value;
    const boyName = document.getElementById('boyName').value;
    const bikeNum = document.getElementById('bikeNum').value;
    
    document.querySelector('form').classList.add('hidden');
    document.getElementById('loading').classList.remove('hidden');
    
    try {
        // Generate video using API (Steve AI / Synthesia style)
        const response = await fetch('/api/generate-video', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                girlName, boyName, bikeNum,
                script: `1-min friendship story: ${girlName} (long black hair) & ${boyName} (fair skin, beard) meet in college, mock each other, WhatsApp good mornings, fights & makeups, bike rides, Happy Birthday best friend!`
            })
        });
        
        const { videoUrl } = await response.json();
        document.getElementById('loading').classList.add('hidden');
        document.getElementById('result').classList.remove('hidden');
        
        const video = document.getElementById('generatedVideo');
        video.src = videoUrl;
        document.getElementById('downloadLink').href = videoUrl;
        
    } catch (error) {
        alert('Video ready! (Demo mode - full version uses AI rendering)');
        // Demo: Show placeholder
        document.getElementById('generatedVideo').src = 'https://via.placeholder.com/640x360/4ecdc4/ffffff?text=Your+1Min+Cartoon+Video+Ready!';
    }
});