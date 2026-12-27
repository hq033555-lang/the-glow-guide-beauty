(() => {
  if (window.ggAssessmentBound) return;
  window.ggAssessmentBound = true;

  const TRACKS = {
    hair: {
      title: "Hair Fall Assessment",
      hubHref: "./hair.html",
      hubLabel: "Explore Hair Guides",
      questions: [
        { id: "duration", q: "1. Hair fall kab se ho raha hai?", options: ["Less than 4 weeks", "1–3 months", "3–6 months", "More than 6 months"] },
        { id: "onset", q: "2. Hair fall gradual hai ya sudden?", options: ["Gradual thinning", "Noticeable sudden increase", "Fluctuating / seasonal"] },
        { id: "scalp", q: "3. Kya scalp par itching ya irritation hai?", options: ["No irritation", "Mild dryness or flaking", "Persistent itching, redness, or tenderness"] },
        { id: "triggers", q: "4. Kya recently illness, stress ya major lifestyle change hua?", options: ["Yes, within last 3–4 months", "Ongoing high stress / sleep shift", "No obvious change"] },
        { id: "products", q: "5. Kya hair products change kiye hain?", options: ["Yes, new shampoo/actives/dye", "Frequent heat or tight styling", "No recent product change"] },
        { id: "family", q: "6. Kya family history mein hair loss hai?", options: ["Yes (one or both sides)", "Not sure", "No known family pattern"] },
        { id: "symptoms", q: "7. Kya hair fall ke saath other symptoms bhi hain?", options: ["None noticed", "Patchy spots, scarring, or oozing/pain", "Fatigue or broader changes"] }
      ],
      factors: "Shedding duration, recent illness or stress, styling friction, and family patterns can overlap.",
      careNote: "Keep cleansing gentle, reduce high-heat or tight tension styling, and patch-test new scalp products.",
      followUp: "Seek prompt care if you notice patchy loss, scarring, pain, or oozing; otherwise track changes for a few weeks and discuss targeted evaluation with a clinician if needed."
    },
    face: {
      title: "Face & Barrier Assessment",
      hubHref: "./face.html",
      hubLabel: "Explore Face Guides",
      questions: [
        { id: "concern", q: "1. Main concern kya hai?", options: ["Breakouts / congestion", "Dryness / tightness", "Dark spots / uneven tone", "Redness / sensitivity"] },
        { id: "duration", q: "2. Yeh pattern kab se chal raha hai?", options: ["Under 2 weeks", "2–8 weeks", "Several months"] },
        { id: "routine", q: "3. Kya recently naye actives ya exfoliants add kiye?", options: ["Yes, multiple actives", "One new product", "No recent change"] },
        { id: "spf", q: "4. Daily broad-spectrum sunscreen use hota hai?", options: ["Most days", "Occasionally", "Rarely / never"] },
        { id: "redflag", q: "5. Kya severe burning, swelling, blisters, ya crusting hai?", options: ["No", "Mild stinging only", "Yes, noticeable swelling/pain/oozing"] }
      ],
      factors: "Active layering, climate shifts, barrier irritation, and UV exposure often interact.",
      careNote: "Prioritize mild cleansing, daily sunscreen as tolerated, and introducing one new product at a time.",
      followUp: "Get urgent evaluation for severe swelling, blistering, crusting, or spreading pain; review persistent breakouts or sensitivity with a dermatologist."
    },
    body: {
      title: "Body & Texture Assessment",
      hubHref: "./body.html",
      hubLabel: "Explore Body Guides",
      questions: [
        { id: "zone", q: "1. Kis area par focus karna hai?", options: ["Back / chest / shoulders", "Arms / thighs (bumps)", "Shins / elbows (dryness)", "Underarms / friction zones"] },
        { id: "friction", q: "2. Sweat, tight clothing, ya shaving/waxing ka role hai?", options: ["Yes, frequent friction/shaving", "Mostly seasonal dryness", "Unsure"] },
        { id: "postcare", q: "3. Shower ke baad moisturizer lagate hain?", options: ["Usually within minutes", "Sometimes", "Rarely"] },
        { id: "redflag", q: "4. Kya deep pain, pus, spreading warmth, ya fever-like signs hain?", options: ["No", "Mild itch only", "Yes"] }
      ],
      factors: "Sweat, friction from clothing or hair removal, and post-shower moisture timing commonly play a role.",
      careNote: "Rinse after heavy workouts, choose breathable fabrics, and apply moisturizer on damp skin.",
      followUp: "Seek prompt medical care for deep pain, pus, spreading warmth, or fever-like symptoms; otherwise adjust routine gradually and monitor."
    }
  };

  const params = new URLSearchParams(window.location.search);
  const requestedTrack = params.get("track");
  const initialTrack = TRACKS[requestedTrack] ? requestedTrack : "hair";

  let state = { track: initialTrack, index: 0, answers: {}, showResults: false };
  const mount = document.getElementById("quizMount");
  if (!mount) return;

  function hasRedFlag(track, answers) {
    if (track === "hair") return answers.symptoms === "Patchy spots, scarring, or oozing/pain";
    if (track === "face") return answers.redflag === "Yes, noticeable swelling/pain/oozing";
    if (track === "body") return answers.redflag === "Yes";
    return false;
  }

  function render() {
    const cfg = TRACKS[state.track];
    const total = cfg.questions.length;

    if (state.showResults) {
      const flagged = hasRedFlag(state.track, state.answers);
      const summaryItems = cfg.questions
        .map((item) => `<li><strong>${item.q}</strong> ${state.answers[item.id] || "Not answered"}</li>`)
        .join("");

      mount.innerHTML = `
        <h2>${cfg.title} — Summary</h2>
        ${flagged ? `
          <div class="flag-box">
            <strong>Priority medical check recommended:</strong> Your selected symptoms include signs (such as patchy loss, pain, oozing, or swelling) that warrant prompt evaluation by a licensed dermatologist or clinician.
          </div>
        ` : ""}
        <p><strong>Your answers (session summary):</strong></p>
        <ul class="summary-list">${summaryItems}</ul>
        <p><strong>Possible contributing factors (not a diagnosis):</strong> ${cfg.factors}</p>
        <p><strong>General care guidance:</strong> ${cfg.careNote} Review the <a href="${cfg.hubHref}">${cfg.hubLabel}</a>.</p>
        <p><strong>When to seek medical advice &amp; follow-up:</strong> ${cfg.followUp} Any lab or diagnostic tests should be decided by a clinician based on your exam and symptoms—not run automatically.</p>
        <div class="quiz-actions" style="margin-top:20px;">
          <button id="retakeBtn" class="btn-primary" type="button">Retake Assessment</button>
          <a class="topic-link" href="${cfg.hubHref}">${cfg.hubLabel} →</a>
        </div>
      `;
      document.getElementById("retakeBtn")?.addEventListener("click", () => {
        state.answers = {};
        state.index = 0;
        state.showResults = false;
        render();
      });
      return;
    }

    const item = cfg.questions[state.index];
    const pct = Math.round(((state.index + 1) / total) * 100);
    const chosen = state.answers[item.id];

    mount.innerHTML = `
      <div class="eyebrow">${cfg.title} • Step ${state.index + 1} of ${total}</div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      <h2 style="margin-top:0;">${item.q}</h2>
      <div class="option-list">
        ${item.options.map((opt) => `
          <button type="button" class="option-btn ${chosen === opt ? "is-selected" : ""}" data-opt="${opt.replace(/"/g, "&quot;")}">${opt}</button>
        `).join("")}
      </div>
      <div class="quiz-actions">
        <button id="backBtn" class="quiz-tab" type="button" ${state.index === 0 ? "disabled" : ""}>Back</button>
        <button id="nextBtn" class="btn-primary" type="button" ${!chosen ? "disabled" : ""}>${state.index === total - 1 ? "See Summary" : "Next"}</button>
      </div>
    `;

    mount.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.answers[item.id] = btn.dataset.opt;
        render();
      });
    });

    document.getElementById("backBtn")?.addEventListener("click", () => {
      if (state.index > 0) {
        state.index -= 1;
        render();
      }
    });

    document.getElementById("nextBtn")?.addEventListener("click", () => {
      if (!state.answers[item.id]) return;
      if (state.index < total - 1) {
        state.index += 1;
      } else {
        state.showResults = true;
      }
      render();
    });
  }

  document.querySelectorAll(".quiz-tab[data-track]").forEach((tab) => {
    tab.setAttribute("aria-pressed", tab.dataset.track === state.track ? "true" : "false");
    tab.addEventListener("click", () => {
      state.track = tab.dataset.track;
      state.index = 0;
      state.answers = {};
      state.showResults = false;
      document.querySelectorAll(".quiz-tab[data-track]").forEach((t) => {
        t.setAttribute("aria-pressed", t === tab ? "true" : "false");
      });
      render();
    });
  });

  render();
})();
