const fetchingData = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => showData(data.data));
};
fetchingData();

const removeClassList = () => {
  const activeBtn = document.querySelectorAll(".lesson");
  activeBtn.forEach((btn) => {
    btn.classList.remove("active");
  });
};

const showData = (lessons) => {
  const lessonContent = document.getElementById("learn-content");
  lessonContent.innerHTML = "";
  for (let lesson of lessons) {
    const btn = document.createElement("div");
    btn.innerHTML = `
    <button id="active-btn-${lesson.level_no}" onclick="showCard(${lesson.level_no})" class="btn btn-outline btn-primary lesson"><i class="fa-solid fa-book-open"></i> Learn ${lesson.level_no}</button>
    `;
    lessonContent.appendChild(btn);
  }
};

const showCard = (id) => {
  manageLoading(true)
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const activeBtn = document.getElementById(`active-btn-${id}`);
      removeClassList();
      activeBtn.classList.add("active");
      showAllLesson(data.data);
    });
};

const showAllLesson = (data) => {
  const cardContent = document.getElementById("word-container");
  cardContent.innerHTML = "";

  if (!data.length) {
    cardContent.innerHTML = `
    <div class=" col-span-3 text-center py-10">
            <img class="mx-auto" src="./assets/alert-error.png">
            <p class="text-gray-400 text-sm">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h1 class="text-2xl font-semibold mt-3">নেক্সট Lesson এ যান</h1>
          </div>`;
    manageLoading(false)
    return;
  }

  data.forEach((item) => {
    const card = document.createElement("div");
    card.innerHTML = `
  <div class="bg-white p-5 rounded-md text-center">
            <h1 class="text-2xl font-semibold">${item.word ? item.word : "no word found"}</h1>
            <p class="py-2">${item.pronunciation ? item.pronunciation : "pronunciation not found"}</p>
            <h2 class="font-bangla font-semibold text-lg mb-5">${item.meaning ? item.meaning : "no mining"}</h2>
            <div class="flex justify-between items-center">
              <button class="p-2 bg-blue-50 hover:bg-blue-400 rounded" onclick="lodeWordDetails(${item.id})"><i class="fa-solid fa-circle-info"></i></button>
              <button class="p-2 bg-blue-50 hover:bg-blue-400 rounded"><i class="fa-solid fa-volume-high"></i></button>
            </div>
          </div>
  `;
    cardContent.appendChild(card);
  });
  manageLoading(false)
};

const lodeWordDetails = async (id) => {
  try {
    
    const url = `https://openapi.programming-hero.com/api/word/${id}`;

    const res = await fetch(url);
    const data = await res.json();
    showWordDetails(data.data);
  } catch (error) {
    console.log(error);
  }
};

const manageLoading = (status) => {
  if (status == true) {
    document.getElementById("loading").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden")

  } else {
    document.getElementById("loading").classList.add("hidden");
    document.getElementById("word-container").classList.remove("hidden")
  }
}


const showWordDetails = (data) => {

  const detailesContainer = document.getElementById("detailes-container");
  detailesContainer.innerHTML = "";

  const card = document.createElement("div");
  card.innerHTML = `
  <div>
              <h2 class="font-semibold text-xl mb-3">${data.word?data.word : "no word"} (<i class="fa-solid fa-microphone"></i>:${data.pronunciation? data.pronunciation : "no pronunciation"})</h2>
              <h2 class="font-semibold text-md">Meaning</h2>
              <p class="font-semibold font-bangla my-2">${data.meaning}</p>
              <h2 class="font-semibold text-md">Example</h2>
              <p class="text-sm">${data.sentence
              }</p>
              <p class="font-semibold font-bangla mt-2">সমার্থক শব্দ গুলো</p>
              <div class="flex gap-3 justify-start items-center">
                <button class="py-1 px-3 bg-blue-50 rounded-md">${data.synonyms[0]}</button>
                <button class="py-1 px-3 bg-blue-50 rounded-md">${data.synonyms[1]}</button>
                <button class="py-1 px-3 bg-blue-50 rounded-md">${data.synonyms[2]}</button>
              </div>
            </div>
  `
  detailesContainer.appendChild(card)
  document.getElementById("word_modal").showModal();
}