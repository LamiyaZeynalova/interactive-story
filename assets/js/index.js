const storyText = document.querySelector(".storyText");
const questionText = document.querySelector(".question");
const choicesContainer = document.getElementById("choices");

// Hekayə mərhələləri
const steps = {
  start: {
    text: `Bakıda qədim bir məhəllədə, illərdir açılmayan bir qapı vardı. Heç
              kim onun arxasında nə olduğunu bilmirdi. Qapının üstündə sadəcə
              bir söz yazılmışdı: “Yalnız seçən girə bilər.” Bir gecə, gənc bir
              arxivçi – adını heç kim bilmirdi – bu qapının qarşısında dayanır.
              Onun əlində iki açar var:   🔑 İlk açar: Tarixə aparır. Keçmişin sirlərini açır, amma bəzən
              insanı orada ilişdirir. <br> 🔑 İkinci açar: Gələcəyə aparır. İnsana
              güc verir, amma bəzən onu öz kölgəsindən qorxudur.`,
    question: " Hansı açarı seçərdin?",
    options: [
      { label: "Birinci açar", next: "tarix" },
      { label: "İkinci açar", next: "gelecek" }
    ]
  },
  tarix: {
    text: `Qapı açılır və arxivçi 1918-ci ilə düşür. Divarda yazılıb: “Gözlə, gələcək səni izləyir.”`,
    question: "Keçmişin sirlərini araşdırmağa davam edirsən?",
    options: [
      { label: "✅ Bəli", next: "kitab" },
      { label: "❌ Xeyr", next: "itki" }
    ]
  },
  gelecek: {
    text: `Qapı açılır və arxivçi 2075-ci ildəki kod laboratoriyasına düşür.`,
    question: "Kodla zamanın axarını dəyişmək istəyirsən?",
    options: [
      { label: "✅ Bəli", next: "dizayn" },
      { label: "❌ Xeyr", next: "xatire" }
    ]
  },
  kitab: {
    text: `O, “Vaxtın Qoruyucuları” adlı kitab tapır...`,
    question: "Kitabı oxumağa davam edirsən?",
    options: [
      { label: "📖 Davam et", next: "qoruyucu" },
      { label: "📕 Bağla", next: "qapanma" }
    ]
  },
  itki: {
    text: `Qapı yoxa çıxır. Arxivçi keçmişdə ilişib qalır.`,
    question: "Yenidən başlamaq istəyirsən?",
    options: [
      { label: "🔁 Başla", next: "start" }
    ]
  },
  dizayn: {
    text: `O, gələcəyin dizaynerinə çevrilir...`,
    question: "Xatirələri qurban verirsən?",
    options: [
      { label: "🧠 Bəli", next: "guc" },
      { label: "💭 Xeyr", next: "geri" }
    ]
  },
  xatire: {
    text: `O, xatirələri qoruyur və gələcəyi dəyişmir.`,
    question: "Yenidən başlamaq istəyirsən?",
    options: [
      { label: "🔁 Başla", next: "start" }
    ]
  },
  qoruyucu: {
    text: `Arxivçi vaxtın qoruyucusuna çevrilir.`,
    question: "Sən də qoruyucu olmaq istəyirsən?",
    options: [
      { label: "🕯️ Bəli", next: "start" },
      { label: "🚪 Xeyr", next: "exit" }
    ]
  },
  qapanma: {
    text: `Kitab bağlanır. Qapı sönür.`,
    question: "Yenidən başlamaq istəyirsən?",
    options: [
      { label: "🔁 Başla", next: "start" }
    ]
  },
  guc: {
    text: `O, gələcəyi formalaşdırır, amma keçmişi unudur.`,
    question: "Yenidən başlamaq istəyirsən?",
    options: [
      { label: "🔁 Başla", next: "start" }
    ]
  },
  geri: {
    text: `O, kodu bağlayır və öz hekayəsini yazmağa başlayır.`,
    question: "Yenidən başlamaq istəyirsən?",
    options: [
      { label: "🔁 Başla", next: "start" }
    ]
  },
  exit: {
    text: `Sən hekayədən çıxırsan. Amma qapı hələ də səni gözləyir.`,
    question: "Yenidən başlamaq istəyirsən?",
    options: [
      { label: "🔁 Başla", next: "start" }
    ]
  }
};

// Mərhələni göstərən funksiya
function renderStep(stepId) {
  const step = steps[stepId];
  storyText.innerHTML = step.text;
  questionText.innerHTML = step.question;

  choicesContainer.innerHTML = ""; // Köhnə düymələri sil

  step.options.forEach(option => {
    const btn = document.createElement("button");
    btn.className = "btn fade-up";
    btn.textContent = option.label;
    btn.onclick = () => renderStep(option.next);
    choicesContainer.appendChild(btn);
  });
}

// İlk mərhələni göstər
document.addEventListener("DOMContentLoaded", () => {
  renderStep("start");
});
