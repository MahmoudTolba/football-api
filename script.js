// Mock match data
const mockMatches = [
    {
      id: 1,
      homeTeam: { name: "Manchester United", logo: "img/manchester-united-crest.png" },
      awayTeam: { name: "Liverpool", logo: "img/liverpool-crest.png" },
      score: { home: 2, away: 1 },
      status: "LIVE",
      minute: 67,
      league: "Premier League",
      venue: "Old Trafford",
      date: "2024-01-15T15:00:00Z",
    },
    {
      id: 2,
      homeTeam: { name: "Barcelona", logo: "img/barcelona-crest.png" },
      awayTeam: { name: "Real Madrid", logo: "img/real-madrid-crest.png" },
      score: { home: 1, away: 1 },
      status: "LIVE",
      minute: 45,
      league: "La Liga",
      venue: "Camp Nou",
      date: "2024-01-15T20:00:00Z",
    },
    {
      id: 3,
      homeTeam: { name: "Bayern Munich", logo: "img/football-club-badge.png" },
      awayTeam: { name: "Borussia Dortmund", logo: "img/borussia-dortmund-logo.png" },
      score: { home: 3, away: 0 },
      status: "FINISHED",
      minute: 90,
      league: "Bundesliga",
      venue: "Allianz Arena",
      date: "2024-01-15T18:30:00Z",
    },
    {
      id: 4,
      homeTeam: { name: "PSG", logo: "img/psg-logo-stylized.png" },
      awayTeam: { name: "Marseille", logo: "img/marseille-logo.png" },
      score: { home: 0, away: 0 },
      status: "SCHEDULED",
      minute: 0,
      league: "Ligue 1",
      venue: "Parc des Princes",
      date: "2024-01-15T21:00:00Z",
    },
    {
      id: 5,
      homeTeam: { name: "Arsenal", logo: "img/arsenal-logo.jpg" },
      awayTeam: { name: "Chelsea", logo: "img/chelsea-logo.jpg" },
      score: { home: 2, away: 2 },
      status: "LIVE",
      minute: 78,
      league: "Premier League",
      venue: "Emirates Stadium",
      date: "2024-01-15T17:30:00Z",
    },
    {
      id: 6,
      homeTeam: { name: "Manchester City", logo: "img/manchester-city-logo.jpg" },
      awayTeam: { name: "Tottenham", logo: "img/tottenham-logo.jpg" },
      score: { home: 1, away: 0 },
      status: "LIVE",
      minute: 34,
      league: "Premier League",
      venue: "Etihad Stadium",
      date: "2024-01-15T19:45:00Z",
    },
    {
      id: 7,
      homeTeam: { name: "Atletico Madrid", logo: "img/atletico-madrid-logo.jpg" },
      awayTeam: { name: "Sevilla", logo: "img/sevilla-logo.jpg" },
      score: { home: 0, away: 1 },
      status: "FINISHED",
      minute: 90,
      league: "La Liga",
      venue: "Wanda Metropolitano",
      date: "2024-01-15T16:15:00Z",
    },
    {
      id: 8,
      homeTeam: { name: "Valencia", logo: "img/valencia-logo.jpg" },
      awayTeam: { name: "Villarreal", logo: "img/villarreal-logo.jpg" },
      score: { home: 2, away: 1 },
      status: "FINISHED",
      minute: 90,
      league: "La Liga",
      venue: "Mestalla",
      date: "2024-01-15T14:00:00Z",
    },
    {
      id: 9,
      homeTeam: { name: "AC Milan", logo: "img/ac-milan-logo.jpg" },
      awayTeam: { name: "Inter Milan", logo: "img/inter-milan-logo.jpg" },
      score: { home: 1, away: 1 },
      status: "LIVE",
      minute: 56,
      league: "Serie A",
      venue: "San Siro",
      date: "2024-01-15T20:45:00Z",
    },
    {
      id: 10,
      homeTeam: { name: "Juventus", logo: "img/juventus-logo.jpg" },
      awayTeam: { name: "Napoli", logo: "img/napoli-logo.jpg" },
      score: { home: 0, away: 0 },
      status: "SCHEDULED",
      minute: 0,
      league: "Serie A",
      venue: "Allianz Stadium",
      date: "2024-01-15T22:00:00Z",
    },
    {
      id: 11,
      homeTeam: { name: "RB Leipzig", logo: "img/rb-leipzig-logo.jpg" },
      awayTeam: { name: "Bayer Leverkusen", logo: "img/bayer-leverkusen-logo.jpg" },
      score: { home: 2, away: 3 },
      status: "FINISHED",
      minute: 90,
      league: "Bundesliga",
      venue: "Red Bull Arena",
      date: "2024-01-15T15:30:00Z",
    },
    {
      id: 12,
      homeTeam: { name: "Eintracht Frankfurt", logo: "img/eintracht-frankfurt-logo.jpg" },
      awayTeam: { name: "VfB Stuttgart", logo: "img/vfb-stuttgart-logo.jpg" },
      score: { home: 1, away: 0 },
      status: "LIVE",
      minute: 23,
      league: "Bundesliga",
      venue: "Deutsche Bank Park",
      date: "2024-01-15T18:30:00Z",
    },
    {
      id: 13,
      homeTeam: { name: "Lyon", logo: "img/lyon-logo.jpg" },
      awayTeam: { name: "Monaco", logo: "img/monaco-logo.jpg" },
      score: { home: 0, away: 2 },
      status: "FINISHED",
      minute: 90,
      league: "Ligue 1",
      venue: "Groupama Stadium",
      date: "2024-01-15T17:00:00Z",
    },
    {
      id: 14,
      homeTeam: { name: "Nice", logo: "img/nice-logo.jpg" },
      awayTeam: { name: "Lille", logo: "img/lille-logo.jpg" },
      score: { home: 1, away: 1 },
      status: "LIVE",
      minute: 82,
      league: "Ligue 1",
      venue: "Allianz Riviera",
      date: "2024-01-15T19:00:00Z",
    },
    {
      id: 15,
      homeTeam: { name: "AS Roma", logo: "img/as-roma-logo.jpg" },
      awayTeam: { name: "Lazio", logo: "img/lazio-logo.jpg" },
      score: { home: 0, away: 0 },
      status: "SCHEDULED",
      minute: 0,
      league: "Serie A",
      venue: "Stadio Olimpico",
      date: "2024-01-15T21:45:00Z",
    },
  ]
  
  // Global variables
  const allMatches = mockMatches
  let filteredMatches = mockMatches
  let selectedMatch = null
  
  // Translation strings
  const translations = {
    en: {
      live_matches: 'Live Matches',
      live_matches_description: 'Stay updated with real-time football matches from around the world',
      no_matches: 'No matches found',
      adjust_search: 'Try adjusting your search or filter criteria',
      all_leagues: 'All Leagues',
      premier_league: 'Premier League',
      la_liga: 'La Liga',
      serie_a: 'Serie A',
      overview: 'Overview',
      stats: 'Statistics',
      lineups: 'Lineups',
      match_details: 'Match Details',
      search_placeholder: 'Search teams...'
    },
    ar: {
      live_matches: 'المباريات المباشرة',
      live_matches_description: 'ابقَ على اطلاع بمباريات كرة القدم المباشرة من جميع أنحاء العالم',
      no_matches: 'لم يتم العثور على مباريات',
      adjust_search: 'حاول تعديل معايير البحث أو التصفية',
      all_leagues: 'كل البطولات',
      premier_league: 'الدوري الإنجليزي',
      la_liga: 'لاليغا',
      serie_a: 'الدوري الإيطالي',
      overview: 'نظرة عامة',
      stats: 'الإحصائيات',
      lineups: 'التشكيلات',
      match_details: 'تفاصيل المباراة',
      search_placeholder: 'ابحث عن الفرق...'
    }
  }
  
  // Current language
  let currentLang = 'en'
  
  // DOM elements
  const matchesGrid = document.getElementById("matchesGrid")
  const searchInput = document.getElementById("searchInput")
  const leagueFilter = document.getElementById("leagueFilter")
  const noMatches = document.getElementById("noMatches")
  const matchModal = document.getElementById("matchModal")
  const closeModal = document.getElementById("closeModal")
  const tabContent = document.getElementById("tabContent")
  
  // Utility functions
  function getStatusBadge(status, minute) {
    switch (status) {
      case "LIVE":
        return `<span class="badge badge-live animate-pulse">LIVE ${minute}'</span>`
      case "FINISHED":
        return `<span class="badge badge-finished">FT</span>`
      case "SCHEDULED":
        return `<span class="badge badge-scheduled">Scheduled</span>`
      default:
        return `<span class="badge badge-scheduled">${status}</span>`
    }
  }
  
  function formatDate(dateString) {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }
  
  function formatFullDate(dateString) {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }
  
  // Render functions
  function renderMatches() {
    if (filteredMatches.length === 0) {
      matchesGrid.innerHTML = ""
      noMatches.classList.remove("hidden")
      return
    }
  
    noMatches.classList.add("hidden")
  
    matchesGrid.innerHTML = filteredMatches
      .map(
        (match) => `
          <div class="card cursor-pointer" onclick="openMatchModal(${match.id})">
              <div class="p-4 pb-3">
                  <div class="flex items-center justify-between mb-4">
                      <span class="badge badge-league text-xs">${match.league}</span>
                      ${getStatusBadge(match.status, match.minute)}
                  </div>
              </div>
              <div class="px-4 pb-4">
                  <div class="space-y-4">
                      <!-- Teams and Score -->
                      <div class="flex items-center justify-between">
                          <div class="flex items-center space-x-3 flex-1">
                              <img
                                  src="${match.homeTeam.logo}"
                                  alt="${match.homeTeam.name}"
                                  class="team-logo"
                              />
                              <span class="font-semibold text-sm">${match.homeTeam.name}</span>
                          </div>
                          <div class="score mx-4">
                              ${match.score.home} - ${match.score.away}
                          </div>
                          <div class="flex items-center space-x-3 flex-1 justify-end">
                              <span class="font-semibold text-sm text-right">${match.awayTeam.name}</span>
                              <img
                                  src="${match.awayTeam.logo}"
                                  alt="${match.awayTeam.name}"
                                  class="team-logo"
                              />
                          </div>
                      </div>
  
                      <!-- Match Info -->
                      <div class="flex items-center justify-between text-sm text-gray-500">
                          <div class="flex items-center space-x-1">
                              <i class="h-4 w-4"></i>
                              <span>${formatDate(match.date)}</span>
                          </div>
                          <span>${match.venue}</span>
                      </div>
                  </div>
              </div>
          </div>
      `,
      )
      .join("")
  
    // Re-initialize Lucide icons
    window.lucide.createIcons()
  }
  
  function renderModalContent(match, activeTab = "overview") {
    let content = ""
  
    switch (activeTab) {
      case "overview":
        content = `
                  <div class="text-center space-y-6">
                      <div class="flex items-center justify-center space-x-8">
                          <div class="text-center">
                              <img
                                  src="${match.homeTeam.logo}"
                                  alt="${match.homeTeam.name}"
                                  class="team-logo-large mx-auto mb-2"
                              />
                              <h3 class="font-bold">${match.homeTeam.name}</h3>
                          </div>
                          <div class="score-large">
                              ${match.score.home} - ${match.score.away}
                          </div>
                          <div class="text-center">
                              <img
                                  src="${match.awayTeam.logo}"
                                  alt="${match.awayTeam.name}"
                                  class="team-logo-large mx-auto mb-2"
                              />
                              <h3 class="font-bold">${match.awayTeam.name}</h3>
                          </div>
                      </div>
  
                      <div class="grid grid-cols-2 gap-4 text-sm">
                          <div class="space-y-2">
                              <div class="flex items-center space-x-2">
                                  <i class="h-4 w-4"></i>
                                  <span>${formatFullDate(match.date)}</span>
                              </div>
                              <div class="flex items-center space-x-2">
                                  <i class="h-4 w-4"></i>
                                  <span>${formatDate(match.date)}</span>
                              </div>
                          </div>
                          <div class="space-y-2">
                              <div class="flex items-center space-x-2">
                                  <i class="h-4 w-4"></i>
                                  <span>${match.league}</span>
                              </div>
                              <div class="flex items-center space-x-2">
                                  <i class="h-4 w-4"></i>
                                  <span>${match.venue}</span>
                              </div>
                          </div>
                      </div>
                  </div>
              `
        break
      case "stats":
        content = `
                  <div class="text-center text-gray-500">
                      <i class="h-12 w-12 mx-auto mb-2"></i>
                      <p>Match statistics will be available during live matches</p>
                  </div>
              `
        break
      case "lineups":
        content = `
                  <div class="text-center text-gray-500">
                      <i class="h-12 w-12 mx-auto mb-2"></i>
                      <p>Team lineups will be available closer to kick-off</p>
                  </div>
              `
        break
    }
  
    tabContent.innerHTML = content
    window.lucide.createIcons()
  }
  
  // Event handlers
  function filterMatches() {
    const searchTerm = searchInput.value.toLowerCase()
    const selectedLeague = leagueFilter.value
  
    filteredMatches = allMatches.filter((match) => {
      const matchesSearch =
        !searchTerm ||
        match.homeTeam.name.toLowerCase().includes(searchTerm) ||
        match.awayTeam.name.toLowerCase().includes(searchTerm)
  
      const matchesLeague = selectedLeague === "All Leagues" || match.league === selectedLeague
  
      return matchesSearch && matchesLeague
    })
  
    renderMatches()
  }
  
  function openMatchModal(matchId) {
    selectedMatch = allMatches.find((match) => match.id === matchId)
    if (selectedMatch) {
      // Update modal header
      const modalHeader = matchModal.querySelector(".flex.items-center.justify-between")
      modalHeader.innerHTML = `
              <h3 class="text-xl font-bold">Match Details</h3>
              <div class="flex items-center space-x-4">
                  ${getStatusBadge(selectedMatch.status, selectedMatch.minute)}
                  <button id="closeModal" class="text-gray-400 hover:text-gray-600">
                      <i class="h-6 w-6"></i>
                  </button>
              </div>
          `
  
      // Reset tabs
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.classList.remove("active", "text-green-600", "border-b-2", "border-green-600")
        btn.classList.add("text-gray-500", "hover:text-gray-700")
      })
      document
        .querySelector('[data-tab="overview"]')
        .classList.add("active", "text-green-600", "border-b-2", "border-green-600")
  
      renderModalContent(selectedMatch, "overview")
      matchModal.classList.remove("hidden")
  
      // Re-attach close event
      document.getElementById("closeModal").addEventListener("click", closeMatchModal)
      window.lucide.createIcons()
    }
  }
  
  function closeMatchModal() {
    matchModal.classList.add("hidden")
    selectedMatch = null
  }
  
  // Language switcher
  function changeLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        element.textContent = translations[lang][key];
      }
    });
    
    // Update select options
    const leagueOptions = document.querySelectorAll('#leagueFilter option');
    leagueOptions.forEach(option => {
      const key = option.getAttribute('data-i18n');
      if (key && translations[lang] && translations[lang][key]) {
        option.textContent = translations[lang][key];
      }
    });
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach((btn, index) => {
      const tabNames = ['overview', 'stats', 'lineups'];
      const key = tabNames[index];
      if (translations[lang] && translations[lang][key]) {
        btn.textContent = translations[lang][key];
      }
    });
    
    // Update search placeholder
    if (translations[lang] && translations[lang].search_placeholder) {
      searchInput.placeholder = translations[lang].search_placeholder;
    }
    
    // Update modal title if open
    if (selectedMatch) {
      const modalTitle = document.querySelector('#matchModal h3');
      if (modalTitle && translations[lang] && translations[lang].match_details) {
        modalTitle.textContent = translations[lang].match_details;
      }
    }
  }
  
  // Event listeners
  searchInput.addEventListener("input", filterMatches);
  leagueFilter.addEventListener("change", filterMatches);
  closeModal.addEventListener("click", closeMatchModal);
  
  // Language selector change
  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) {
    languageSelect.addEventListener('change', (e) => {
      changeLanguage(e.target.value);
    });
  }
  
  // Tab switching functionality
  document.addEventListener('click', function(e) {
    const tabBtn = e.target.closest('.tab-btn');
    if (!tabBtn) return;
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active', 'text-green-600', 'border-b-2', 'border-green-600');
      btn.classList.add('text-gray-500', 'hover:text-gray-700');
    });
    
    // Add active class to clicked button
    tabBtn.classList.add('active', 'text-green-600', 'border-b-2', 'border-green-600');
    tabBtn.classList.remove('text-gray-500', 'hover:text-gray-700');
    
    // Update tab content
    const tabName = tabBtn.getAttribute('data-tab');
    if (selectedMatch) {
      renderModalContent(selectedMatch, tabName);
    }
  });
  
  // Close modal when clicking outside
  matchModal.addEventListener("click", (e) => {
    if (e.target === matchModal) {
      closeMatchModal()
    }
  })
  
  // Initialize the app
  document.addEventListener("DOMContentLoaded", () => {
    // Set initial language
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    if (languageSelect) {
      languageSelect.value = savedLang;
    }
    changeLanguage(savedLang);
    
    renderMatches();
    window.lucide.createIcons();
  
    // Simulate live updates every 30 seconds
    setInterval(() => {
      allMatches.forEach((match) => {
        if (match.status === "LIVE" && Math.random() > 0.7) {
          match.minute += Math.floor(Math.random() * 3) + 1
          if (Math.random() > 0.8) {
            const team = Math.random() > 0.5 ? "home" : "away"
            match.score[team]++
          }
        }
      })
      filterMatches()
    }, 30000)
  })
  