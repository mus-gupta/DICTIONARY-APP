    async function getWord() {
      const word = document.getElementById("wordInput").value.trim();
      const result = document.getElementById("result");
      result.innerHTML = "Loading...";

      if (!word) {
        result.innerHTML = "Please enter a word.";
        return;
      }

      try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        const data = await response.json();

        if (data.title) {
          result.innerHTML = "❌ Word not found!";
          return;
        }

        const wordData = data[0];
        const phonetics = wordData.phonetics.find(p => p.text) || {};
        const audio = wordData.phonetics.find(p => p.audio) || {};
        const meaning = wordData.meanings[0];
        const definition = meaning.definitions[0].definition;
        const example = meaning.definitions[0].example || "No example available.";
        const synonyms = meaning.synonyms.length > 0 ? meaning.synonyms.slice(0, 5) : [];

        result.innerHTML = `
          <div class="word">
            ${wordData.word} 
            ${audio.audio ? `<button onclick="playAudio('${audio.audio}')">🔊</button>` : ""}
          </div>
          <div class="phonetics">${meaning.partOfSpeech} ${phonetics.text || ""}</div>
          <div class="meaning">
            <div class="title">Meaning</div>
            <div>${definition}</div>
          </div>
          <div class="example">
            <div class="title">Example</div>
            <div>${example}</div>
          </div>
          <div class="synonyms">
            <div class="title">Synonyms</div>
            ${synonyms.length > 0 ? synonyms.map(s => `<span>${s}</span>`).join(" ") : "No synonyms available."}
          </div>
        `;
      } catch (err) {
        console.error(err);
        result.innerHTML = "⚠ Error fetching data.";
      }
    }

    function playAudio(url) {
      const audio = new Audio(url);
      audio.play();
    }
