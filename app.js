// 웹 애플리케이션 상호작용 및 동적 렌더링 로직

document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const plannerForm = document.getElementById("planner-form");
  const outputWrapper = document.getElementById("output-wrapper");
  const placeholderScreen = document.getElementById("placeholder-screen");
  const loaderScreen = document.getElementById("loader-screen");
  const resultScreen = document.getElementById("result-screen");
  
  const loaderText = document.getElementById("loader-text");
  const progressBarIndicator = document.getElementById("progress-bar-indicator");

  const durationRange = document.getElementById("duration-range");
  const labelSteps = document.querySelectorAll(".label-step");

  // Tab switching
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  // Result details elements
  const badgeDestStyle = document.getElementById("badge-dest-style");
  const resultTitle = document.getElementById("result-title");
  const badgeCompanionInfo = document.getElementById("badge-companion-info");
  const resultTotalValue = document.getElementById("result-total-value");
  const tableTotalValue = document.getElementById("table-total-value");

  const itineraryTimeline = document.getElementById("itinerary-timeline");
  const budgetTableBody = document.getElementById("budget-table-body");
  const assetTipsList = document.getElementById("asset-tips-list");

  // Buttons
  const btnCopy = document.getElementById("btn-copy");
  const btnReset = document.getElementById("btn-reset");

  let currentResultData = null; // Store for markdown copy
  let currentSelections = null;

  // --------------------------------------------------------------------------
  // DURATION SLIDER LOGIC
  // --------------------------------------------------------------------------
  durationRange.addEventListener("input", (e) => {
    const value = parseInt(e.target.value);
    labelSteps.forEach(step => {
      const stepVal = parseInt(step.getAttribute("data-val"));
      if (stepVal === value) {
        step.classList.add("active");
      } else {
        step.classList.remove("active");
      }
    });
  });

  // Clicking slider labels directly moves the slider
  labelSteps.forEach(step => {
    step.addEventListener("click", () => {
      const stepVal = parseInt(step.getAttribute("data-val"));
      durationRange.value = stepVal;
      // Trigger input event to update classes
      durationRange.dispatchEvent(new Event("input"));
    });
  });

  // --------------------------------------------------------------------------
  // FORM SUBMISSION & SIMULATED AI LOADER
  // --------------------------------------------------------------------------
  plannerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // 1. Gather form values
    const destination = document.querySelector('input[name="destination"]:checked').value;
    const duration = parseInt(durationRange.value);
    const companion = document.querySelector('input[name="companion"]:checked').value;
    const style = document.querySelector('input[name="style"]:checked').value;

    currentSelections = { destination, duration, companion, style };

    // 2. Switch screens
    placeholderScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    loaderScreen.classList.remove("hidden");
    outputWrapper.classList.remove("empty-state");

    // Reset progress bar
    progressBarIndicator.style.width = "0%";

    // 3. Simulated progress sequence
    let progress = 0;
    const loadingSteps = [
      { max: 25, text: "선택하신 도시의 실시간 로컬 명소 조회 중..." },
      { max: 55, text: "이동 경로 시뮬레이션 및 동선 최적화 중..." },
      { max: 80, text: "동행인 인원 기반 호텔 최저가 비교 중..." },
      { max: 100, text: "스마트 자산 관리사 AI 예산 분배 연산 완료!" }
    ];

    let currentStepIdx = 0;

    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4; // increment randomly
      if (progress >= 100) {
        progress = 100;
        progressBarIndicator.style.width = "100%";
        clearInterval(interval);

        // Rendering data and transition
        setTimeout(() => {
          generateAndRenderResult(destination, style, companion, duration);
          loaderScreen.classList.add("hidden");
          resultScreen.classList.remove("hidden");
        }, 300);
      } else {
        progressBarIndicator.style.width = `${progress}%`;
        
        // Update texts based on progress
        const currentStep = loadingSteps[currentStepIdx];
        if (progress >= currentStep.max && currentStepIdx < loadingSteps.length - 1) {
          currentStepIdx++;
        }
        loaderText.textContent = loadingSteps[currentStepIdx].text;
      }
    }, 60);
  });

  // --------------------------------------------------------------------------
  // RENDER ENGINE
  // --------------------------------------------------------------------------
  function generateAndRenderResult(destId, styleId, companionId, duration) {
    const data = calculateBudget(destId, styleId, companionId, duration);
    if (!data) return;

    currentResultData = data;

    const destName = TRAVEL_DATABASE.destinations[destId].name;
    const styleName = TRAVEL_DATABASE.destinations[destId].styles[styleId].styleName;
    const companionObj = TRAVEL_DATABASE.companions[companionId];

    // 1. Meta Headers
    badgeDestStyle.textContent = `${destName} · ${styleName}`;
    resultTitle.textContent = `나홀로 힐링을 위한 ${duration - 1}박 ${duration}일 포트폴리오`;
    
    // Customize title based on companion
    if (companionId !== "solo") {
      resultTitle.textContent = `${companionObj.name} 함께하는 ${duration - 1}박 ${duration}일 포트폴리오`;
    }
    
    badgeCompanionInfo.innerHTML = `⚙️ <strong>동행 모드:</strong> ${companionObj.text}`;
    
    const formattedTotal = `${data.totalCost.toLocaleString()}원`;
    resultTotalValue.textContent = formattedTotal;
    tableTotalValue.textContent = formattedTotal;

    // 2. ITINERARY TIMELINE (Tab 1)
    let timelineHTML = "";

    // Hotel card at the top of the timeline
    const hotelData = TRAVEL_DATABASE.destinations[destId].styles[styleId].hotel;
    timelineHTML += `
      <div class="hotel-spot-card">
        <div class="hotel-header-group">
          <span class="hotel-badge">🏢 추천 숙소</span>
          <span class="hotel-name">${hotelData.name}</span>
        </div>
        <div class="spot-card">
          <div class="spot-info">
            <p class="hotel-desc">${hotelData.desc}</p>
            <p class="spot-desc" style="margin-top:4px; font-weight:600; color:var(--secondary-color);">
              2박 예산: ${data.hotel.cost.toLocaleString()}원 (기본 1박 ${hotelData.costPerNight.toLocaleString()}원)
            </p>
          </div>
          <a href="https://search.naver.com/search.naver?query=${encodeURIComponent(destName + ' ' + hotelData.name)}" 
             target="_blank" class="map-btn">
            📍 지도 검색
          </a>
        </div>
      </div>
    `;

    // Timeline Days
    data.itinerary.forEach(day => {
      timelineHTML += `
        <div class="timeline-day">
          <div class="day-marker"></div>
          <h3 class="day-title">📅 Day ${day.day}</h3>
          <p class="day-theme">${day.theme}</p>
          <div class="spot-cards-container">
      `;

      // Intertwine activities and dinings logically
      const allSpots = [];
      day.dining.forEach(dine => {
        allSpots.push({ type: "dine", time: dine.mealType === "런치" ? 12 : (dine.mealType === "디저트" ? 15 : 19), item: dine });
      });
      day.activities.forEach((act, idx) => {
        allSpots.push({ type: "act", time: idx === 0 ? 10 : 16, item: act });
      });

      // Sort by simulated time
      allSpots.sort((a, b) => a.time - b.time);

      allSpots.forEach(spot => {
        const isDine = spot.type === "dine";
        const tagText = isDine ? `${spot.item.mealType} 맛집` : "힐링/명소";
        const tagClass = isDine ? "dine" : "act";

        timelineHTML += `
          <div class="spot-card">
            <div class="spot-info">
              <div class="spot-header-group">
                <span class="spot-tag ${tagClass}">${tagText}</span>
                <span class="spot-name">${spot.item.name}</span>
              </div>
              <p class="spot-desc">${spot.item.desc}</p>
            </div>
            <a href="https://search.naver.com/search.naver?query=${encodeURIComponent(destName + ' ' + spot.item.name)}" 
               target="_blank" class="map-btn">
              📍 지도 검색
            </a>
          </div>
        `;
      });

      timelineHTML += `
          </div>
        </div>
      `;
    });

    itineraryTimeline.innerHTML = timelineHTML;

    // 3. BUDGET TABLE (Tab 2)
    let tableHTML = "";
    
    // Add Hotel Row
    tableHTML += `
      <tr>
        <td><span class="badge">숙소</span></td>
        <td><strong>${data.hotel.name}</strong></td>
        <td>${data.hotel.note}</td>
        <td class="text-right"><strong>${data.hotel.cost.toLocaleString()}원</strong></td>
      </tr>
    `;

    // Details Rows
    data.details.forEach(item => {
      const badgeClass = item.category === "식비" ? "warning-color" : "success-color";
      const catEmoji = item.category === "식비" ? "🍳" : (item.category === "교통비" ? "🚗" : "🏞️");
      tableHTML += `
        <tr>
          <td><span class="badge" style="background:rgba(255,255,255,0.05); color:#fff;">${catEmoji} ${item.category}</span></td>
          <td><strong>${item.name}</strong></td>
          <td><span class="note-text">${item.note}</span></td>
          <td class="text-right">${item.cost.toLocaleString()}원</td>
        </tr>
      `;
    });

    budgetTableBody.innerHTML = tableHTML;

    // 4. DONUT CHART (Tab 2)
    renderDonutChart(data);

    // 5. ASSET TIPS (Tab 3)
    let tipsHTML = "";
    data.tips.forEach(tip => {
      tipsHTML += `<li>${tip}</li>`;
    });
    assetTipsList.innerHTML = tipsHTML;

    // Switch back to the first tab (Itinerary)
    tabButtons[0].click();
  }

  function renderDonutChart(data) {
    const hotelCost = data.hotel.cost;
    const diningCost = data.diningCost;
    const activityCost = data.activityCost;
    const transportCost = data.transportCost;

    const total = data.totalCost;

    const categories = [
      { label: "숙박비", value: hotelCost, color: "#8b5cf6" },
      { label: "식비", value: diningCost, color: "#f59e0b" },
      { label: "관광/스파", value: activityCost, color: "#10b981" },
      { label: "교통비", value: transportCost, color: "#06b6d4" }
    ];

    const chartLegend = document.getElementById("budget-legend");
    const donutSvg = document.getElementById("budget-donut");

    // Clear previous slices except the background track
    const slices = donutSvg.querySelectorAll(".donut-slice");
    slices.forEach(slice => slice.remove());

    let accumulatedPercentage = 0;
    let legendHTML = "";

    categories.forEach(cat => {
      const percentage = (cat.value / total) * 100;
      
      // Donut slice variables
      const radius = 40;
      const circumference = 2 * Math.PI * radius; // ~251.3
      const strokeDashArray = `${(percentage / 100) * circumference} ${circumference}`;
      const strokeDashOffset = -((accumulatedPercentage / 100) * circumference);

      // Create SVG Circle slice
      if (percentage > 0) {
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", "50");
        circle.setAttribute("cy", "50");
        circle.setAttribute("r", radius.toString());
        circle.setAttribute("fill", "transparent");
        circle.setAttribute("stroke", cat.color);
        circle.setAttribute("stroke-width", "8");
        circle.setAttribute("stroke-dasharray", strokeDashArray);
        circle.setAttribute("stroke-dashoffset", strokeDashOffset.toString());
        circle.classList.add("donut-slice");
        donutSvg.appendChild(circle);
      }

      accumulatedPercentage += percentage;

      // Legend HTML
      legendHTML += `
        <div class="legend-item">
          <div class="legend-color" style="background-color: ${cat.color};"></div>
          <span class="legend-label">${cat.label} (${Math.round(percentage)}%)</span>
          <span class="legend-value">${cat.value.toLocaleString()}원</span>
        </div>
      `;
    });

    chartLegend.innerHTML = legendHTML;
  }

  // --------------------------------------------------------------------------
  // TAB SWITCHING INTERACTION
  // --------------------------------------------------------------------------
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Remove active from all tabs & panels
      tabButtons.forEach(b => b.classList.remove("active"));
      tabPanels.forEach(p => p.classList.remove("active"));

      // Set active
      btn.classList.add("active");
      const tabName = btn.getAttribute("data-tab");
      document.getElementById(`panel-${tabName}`).classList.add("active");
    });
  });

  // --------------------------------------------------------------------------
  // BUTTONS: RESET & COPY TO MARKDOWN
  // --------------------------------------------------------------------------
  btnReset.addEventListener("click", () => {
    resultScreen.classList.add("hidden");
    placeholderScreen.classList.remove("hidden");
    outputWrapper.classList.add("empty-state");
    currentResultData = null;
    currentSelections = null;
  });

  btnCopy.addEventListener("click", () => {
    if (!currentResultData || !currentSelections) return;

    const destName = TRAVEL_DATABASE.destinations[currentSelections.destination].name;
    const styleName = TRAVEL_DATABASE.destinations[currentSelections.destination].styles[currentSelections.style].styleName;
    const companionObj = TRAVEL_DATABASE.companions[currentSelections.companion];
    
    // Build Markdown string
    let md = `## ✈️ ROAM & RICH 맞춤형 여행 일정 및 예산 포트폴리오\n\n`;
    md += `*   **목적지 & 스타일:** ${destName} · ${styleName}\n`;
    md += `*   **일정:** ${currentSelections.duration - 1}박 ${currentSelections.duration}일\n`;
    md += `*   **동행 모드:** ${companionObj.text}\n`;
    md += `*   **총 산출 예산:** **${currentResultData.totalCost.toLocaleString()}원**\n\n`;

    md += `### 🗺️ 여행 일정 요약\n\n`;
    
    // Add Hotel Info
    const hotelData = TRAVEL_DATABASE.destinations[currentSelections.destination].styles[currentSelections.style].hotel;
    md += `*   **추천 숙소:** [${hotelData.name}](https://search.naver.com/search.naver?query=${encodeURIComponent(destName + ' ' + hotelData.name)}) - ${hotelData.desc}\n`;
    md += `    *   숙박 예산: ${currentResultData.hotel.cost.toLocaleString()}원\n\n`;

    // Add Daily spots
    currentResultData.itinerary.forEach(day => {
      md += `#### 📅 Day ${day.day} - ${day.theme}\n`;
      
      // Dynamic rendering of spots
      const allSpots = [];
      day.dining.forEach(dine => {
        allSpots.push({ type: "dine", time: dine.mealType === "런치" ? 12 : (dine.mealType === "디저트" ? 15 : 19), name: dine.name, desc: dine.desc, meta: `${dine.mealType} 맛집` });
      });
      day.activities.forEach((act, idx) => {
        allSpots.push({ type: "act", time: idx === 0 ? 10 : 16, name: act.name, desc: act.desc, meta: "힐링/명소" });
      });
      allSpots.sort((a, b) => a.time - b.time);

      allSpots.forEach(spot => {
        md += `*   [${spot.name}](https://search.naver.com/search.naver?query=${encodeURIComponent(destName + ' ' + spot.name)}) (${spot.meta})\n`;
        md += `    *   ${spot.desc}\n`;
      });
      md += `\n`;
    });

    md += `### 💰 예산 상세 명세서 (KRW)\n\n`;
    md += `| 구분 | 항목 | 상세 구성 내역 | 비용 (원) |\n`;
    md += `| :--- | :--- | :--- | :--- |\n`;
    md += `| 숙소 | ${currentResultData.hotel.name} | ${currentResultData.hotel.note} | ${currentResultData.hotel.cost.toLocaleString()} |\n`;
    
    currentResultData.details.forEach(item => {
      md += `| ${item.category} | ${item.name} | ${item.note} | ${item.cost.toLocaleString()} |\n`;
    });
    md += `| **합계** | **최종 산출 예산** | **VAT 포함 기준** | **${currentResultData.totalCost.toLocaleString()}** |\n\n`;

    md += `### 💳 스마트 자산 관리 팁\n\n`;
    currentResultData.tips.forEach(tip => {
      md += `*   ${tip}\n`;
    });

    // Copy to clipboard
    navigator.clipboard.writeText(md).then(() => {
      const originalText = btnCopy.innerHTML;
      btnCopy.innerHTML = `<span>✅ 복사 완료!</span>`;
      setTimeout(() => {
        btnCopy.innerHTML = originalText;
      }, 1500);
    }).catch(err => {
      alert("클립보드 복사에 실패했습니다: " + err);
    });
  });
});
