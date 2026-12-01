// 한경국립대학교(안성캠퍼스) 주변 실제 식당/카페/주점 데이터 (사용자 제공 리스트 기반)
const RESTAURANTS = [
  // 식당 (81개)
  { id: "s-1", name: "정직화벌집삼겹 안성석정점", category: "식당", subCategory: "고기구이" },
  { id: "s-2", name: "한상제육", category: "식당", subCategory: "한식" },
  { id: "s-3", name: "시골감자탕", category: "식당", subCategory: "한식" },
  { id: "s-4", name: "24시전주명가콩나물국밥 안성아양점", category: "식당", subCategory: "한식" },
  { id: "s-5", name: "달짜네 맛있는 곱창", category: "식당", subCategory: "곱창" },
  { id: "s-6", name: "엄마밥상 한식&분식", category: "식당", subCategory: "한식" },
  { id: "s-7", name: "칭찬", category: "식당", subCategory: "중식" },
  { id: "s-8", name: "나라스시", category: "식당", subCategory: "일식" },
  { id: "s-9", name: "마장동 김씨 안성점", category: "식당", subCategory: "고기구이" },
  { id: "s-10", name: "하루포케 안성한경대점", category: "식당", subCategory: "포케" },
  { id: "s-11", name: "라무", category: "식당", subCategory: "일식" },
  { id: "s-12", name: "우짱베기 안성점", category: "식당", subCategory: "고기구이" },
  { id: "s-13", name: "맛춤 편백집", category: "식당", subCategory: "편백찜" },
  { id: "s-14", name: "김삼구-김치삼겹구이", category: "식당", subCategory: "고기구이" },
  { id: "s-15", name: "김사부 곱창명가 안성중앙점", category: "식당", subCategory: "곱창" },
  { id: "s-16", name: "통큰솥뚜껑닭볶음탕 안성아양점", category: "식당", subCategory: "닭볶음탕" },
  { id: "s-17", name: "79네 수육국밥&철판", category: "식당", subCategory: "한식" },
  { id: "s-18", name: "정담", category: "식당", subCategory: "한식" },
  { id: "s-19", name: "안성 뼈해장국", category: "식당", subCategory: "한식" },
  { id: "s-20", name: "진1926 아양점", category: "식당", subCategory: "고기구이" },
  { id: "s-21", name: "훌랄라 안성아양지구점", category: "식당", subCategory: "치킨" },
  { id: "s-22", name: "택이네조개전골 안성점", category: "식당", subCategory: "해산물" },
  { id: "s-23", name: "대박곱창", category: "식당", subCategory: "곱창" },
  { id: "s-24", name: "한옥마을 비빔밥&솥밥 안성점", category: "식당", subCategory: "한식" },
  { id: "s-25", name: "호시탐탐 꼬마김밥", category: "식당", subCategory: "분식" },
  { id: "s-26", name: "정통집 안성점", category: "식당", subCategory: "고기구이" },
  { id: "s-27", name: "김혜옥칼국수", category: "식당", subCategory: "면요리" },
  { id: "s-28", name: "아양돈", category: "식당", subCategory: "고기구이" },
  { id: "s-29", name: "구이구이쪽갈비 안성점", category: "식당", subCategory: "고기구이" },
  { id: "s-30", name: "목구멍 안성점", category: "식당", subCategory: "고기구이" },
  { id: "s-31", name: "형제철판", category: "식당", subCategory: "철판요리" },
  { id: "s-32", name: "사리원", category: "식당", subCategory: "한식" },
  { id: "s-33", name: "한신우동 안성점", category: "식당", subCategory: "면요리" },
  { id: "s-34", name: "샤브마니아 안성CGV점", category: "식당", subCategory: "샤브샤브" },
  { id: "s-35", name: "황금누룽지 삼계탕", category: "식당", subCategory: "한식" },
  { id: "s-36", name: "가장맛있는족발 아양점", category: "식당", subCategory: "족발" },
  { id: "s-37", name: "덮밥좋은날", category: "식당", subCategory: "일식" },
  { id: "s-38", name: "강릉교동짬뽕 안성중앙로점", category: "식당", subCategory: "중식" },
  { id: "s-39", name: "맛있는한상", category: "식당", subCategory: "한식" },
  { id: "s-40", name: "대동국수 안성한경대점", category: "식당", subCategory: "한식" },
  { id: "s-41", name: "하린반점 안성한경대본점", category: "식당", subCategory: "중식" },
  { id: "s-42", name: "안성돌곱창", category: "식당", subCategory: "곱창" },
  { id: "s-43", name: "항아리보쌈 한경대점", category: "식당", subCategory: "보쌈" },
  { id: "s-44", name: "고래만두", category: "식당", subCategory: "분식" },
  { id: "s-45", name: "무쇠한판", category: "식당", subCategory: "고기구이" },
  { id: "s-46", name: "안성초밥집", category: "식당", subCategory: "일식" },
  { id: "s-47", name: "오징어나라", category: "식당", subCategory: "해산물" },
  { id: "s-48", name: "이춘실 아구찜", category: "식당", subCategory: "해산물" },
  { id: "s-49", name: "화성식당", category: "식당", subCategory: "한식" },
  { id: "s-50", name: "청기와뼈해장국감자탕", category: "식당", subCategory: "한식" },
  { id: "s-51", name: "먹보식당", category: "식당", subCategory: "한식" },
  { id: "s-52", name: "메밀촌막국수", category: "식당", subCategory: "면요리" },
  { id: "s-53", name: "두꺼비", category: "식당", subCategory: "한식" },
  { id: "s-54", name: "고향만두", category: "식당", subCategory: "분식" },
  { id: "s-55", name: "제주흑돼지", category: "식당", subCategory: "고기구이" },
  { id: "s-56", name: "노브랜드버거 안성석정점", category: "식당", subCategory: "햄버거" },
  { id: "s-57", name: "두끼 안성점", category: "식당", subCategory: "떡볶이" },
  { id: "s-58", name: "쇼쿠지 안성중앙점", category: "식당", subCategory: "일식" },
  { id: "s-59", name: "니하오 마라탕", category: "식당", subCategory: "중식" },
  { id: "s-60", name: "샤오바오 안성점", category: "식당", subCategory: "중식" },
  { id: "s-61", name: "신대해 500원 양꼬치", category: "식당", subCategory: "양꼬치" },
  { id: "s-62", name: "쑝쑝돈까스 이마트안성점", category: "식당", subCategory: "돈가스" },
  { id: "s-63", name: "피자알볼로 안성점", category: "식당", subCategory: "피자" },
  { id: "s-64", name: "맛찬들 왕소금구이 안성석정점", category: "식당", subCategory: "고기구이" },
  { id: "s-65", name: "칠구곱창", category: "식당", subCategory: "곱창" },
  { id: "s-66", name: "싱싱생고기삼겹살", category: "식당", subCategory: "고기구이" },
  { id: "s-67", name: "청년고기장수 안성아양점", category: "식당", subCategory: "고기구이" },
  { id: "s-68", name: "하남돼지집 안성아양점", category: "식당", subCategory: "고기구이" },
  { id: "s-69", name: "진짜무쇠삼겹", category: "식당", subCategory: "고기구이" },
  { id: "s-70", name: "고기앤미트", category: "식당", subCategory: "고기구이" },
  { id: "s-71", name: "양철북곱창 안성석정점", category: "식당", subCategory: "곱창" },
  { id: "s-72", name: "소랏간", category: "식당", subCategory: "한식" },
  { id: "s-73", name: "대박 꽃돼지 정육식당", category: "식당", subCategory: "고기구이" },
  { id: "s-74", name: "착한막창", category: "식당", subCategory: "고기구이" },
  { id: "s-75", name: "마왕족발", category: "식당", subCategory: "족발" },
  { id: "s-76", name: "곱떡치떡 안성석정점", category: "식당", subCategory: "분식" },
  { id: "s-77", name: "살찐 돼지집", category: "식당", subCategory: "고기구이" },
  { id: "s-78", name: "고담식당", category: "식당", subCategory: "한식" },
  { id: "s-79", name: "연탄돼지갈비 안성점", category: "식당", subCategory: "고기구이" },
  { id: "s-80", name: "안성곱창", category: "식당", subCategory: "곱창" },
  { id: "s-81", name: "현수사 참치", category: "식당", subCategory: "일식" },

  // 카페·디저트 (25개)
  { id: "c-1", name: "봉명동내커피 안성점", category: "카페·디저트", subCategory: "커피" },
  { id: "c-2", name: "피다(Pida)", category: "카페·디저트", subCategory: "카페" },
  { id: "c-3", name: "우지커피 안성아양점", category: "카페·디저트", subCategory: "커피" },
  { id: "c-4", name: "더벤티 안성석정점", category: "카페·디저트", subCategory: "커피" },
  { id: "c-5", name: "달빛별빛", category: "카페·디저트", subCategory: "카페" },
  { id: "c-6", name: "감성커피 안성아양점", category: "카페·디저트", subCategory: "커피" },
  { id: "c-7", name: "Elims(엘림스)", category: "카페·디저트", subCategory: "카페" },
  { id: "c-8", name: "공차 이마트안성점", category: "카페·디저트", subCategory: "버블티" },
  { id: "c-9", name: "팔공티 안성아양점", category: "카페·디저트", subCategory: "버블티" },
  { id: "c-10", name: "더리터 한경대점", category: "카페·디저트", subCategory: "커피" },
  { id: "c-11", name: "블룸(bloom)", category: "카페·디저트", subCategory: "카페" },
  { id: "c-12", name: "석정동 베이커리카페", category: "카페·디저트", subCategory: "베이커리카페" },
  { id: "c-13", name: "에이치커피(H COFFEE)", category: "카페·디저트", subCategory: "카페" },
  { id: "c-14", name: "에그셀런트 안성중앙점", category: "카페·디저트", subCategory: "샌드위치·카페" },
  { id: "c-15", name: "카페아이엔지 한경대점", category: "카페·디저트", subCategory: "교내카페" },
  { id: "c-16", name: "카페룰루랄라", category: "카페·디저트", subCategory: "카페" },
  { id: "c-17", name: "스타벅스 안성석정DT점", category: "카페·디저트", subCategory: "커피" },
  { id: "c-18", name: "커피지애", category: "카페·디저트", subCategory: "카페" },
  { id: "c-19", name: "다즐링북스", category: "카페·디저트", subCategory: "북카페" },
  { id: "c-20", name: "페리도트", category: "카페·디저트", subCategory: "카페" },
  { id: "c-21", name: "카페드 플로르", category: "카페·디저트", subCategory: "카페" },
  { id: "c-22", name: "투썸플레이스 안성한경대점", category: "카페·디저트", subCategory: "커피·디저트" },
  { id: "c-23", name: "토프레소 안성비룡점", category: "카페·디저트", subCategory: "커피" },
  { id: "c-24", name: "카페소월", category: "카페·디저트", subCategory: "카페" },
  { id: "c-25", name: "이디야커피 안성한경대점", category: "카페·디저트", subCategory: "커피" },

  // 일반 주점·술집 (19개)
  { id: "p-1", name: "대포집", category: "주점·호프", subCategory: "호프" },
  { id: "p-2", name: "춘화네포차", category: "주점·호프", subCategory: "포차" },
  { id: "p-3", name: "주공간", category: "주점·호프", subCategory: "주점" },
  { id: "p-4", name: "요리주점 편지", category: "주점·호프", subCategory: "요리주점" },
  { id: "p-5", name: "장미맨숀 안성석정점", category: "주점·호프", subCategory: "요리주점" },
  { id: "p-6", name: "새벽곰", category: "주점·호프", subCategory: "요리주점" },
  { id: "p-7", name: "쏘시지요 석정점", category: "주점·호프", subCategory: "맥주·호프" },
  { id: "p-8", name: "명수포차", category: "주점·호프", subCategory: "포차" },
  { id: "p-9", name: "꼬지사께 안성석정점", category: "주점·호프", subCategory: "요리주점" },
  { id: "p-10", name: "술속의밤 아양점", category: "주점·호프", subCategory: "요리주점" },
  { id: "p-11", name: "무지개맥주 안성점", category: "주점·호프", subCategory: "호프" },
  { id: "p-12", name: "호맥 안성점", category: "주점·호프", subCategory: "호프" },
  { id: "p-13", name: "라스트춘선 안성점", category: "주점·호프", subCategory: "요리주점" },
  { id: "p-14", name: "사카바 마치", category: "주점·호프", subCategory: "일식주점" },
  { id: "p-15", name: "투다리", category: "주점·호프", subCategory: "호프" },
  { id: "p-16", name: "도리끼", category: "주점·호프", subCategory: "요리주점" },
  { id: "p-17", name: "술이야 2014", category: "주점·호프", subCategory: "호프" },
  { id: "p-18", name: "경자네 포차", category: "주점·호프", subCategory: "포차" },
  { id: "p-19", name: "와와수산포차 안성점", category: "주점·호프", subCategory: "포차" }
];

// 로컬 스토리지 관리 함수
const STORAGE_USERS = "hknu_food_users";
const STORAGE_CURRENT_USER = "hknu_food_current_user";
const STORAGE_FAVORITES = "hknu_food_favorites";
const STORAGE_RATINGS = "hknu_food_ratings";

function getUsers() {
  return JSON.parse(localStorage.getItem(STORAGE_USERS) || "[]");
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(STORAGE_CURRENT_USER) || "null");
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_CURRENT_USER);
  }
}

function getFavorites() {
  return JSON.parse(localStorage.getItem(STORAGE_FAVORITES) || "{}");
}

function saveFavorites(favs) {
  localStorage.setItem(STORAGE_FAVORITES, JSON.stringify(favs));
}

function getRatings() {
  return JSON.parse(localStorage.getItem(STORAGE_RATINGS) || "{}");
}

function saveRatings(ratings) {
  localStorage.setItem(STORAGE_RATINGS, JSON.stringify(ratings));
}

// 네이버 지도 정확한 플레이스 검색 링크 생성 (안성 지역 검색 연동)
function getNaverMapSearchUrl(name) {
  return `https://map.naver.com/p/search/${encodeURIComponent(name + " 안성")}`;
}

// 상태 변수
let currentCategory = "all";
let currentSearch = "";
let showFavOnly = false;

// DOM 요소
const restaurantGrid = document.getElementById("restaurant-grid");
const categoryFilters = document.getElementById("category-filters");
const searchInput = document.getElementById("search-input");
const searchReset = document.getElementById("search-reset");
const favOnlyCheckbox = document.getElementById("fav-only-checkbox");
const resultCount = document.getElementById("result-count");

const authModal = document.getElementById("auth-modal");
const modalOverlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const switchToSignup = document.getElementById("switch-to-signup");
const switchToLogin = document.getElementById("switch-to-login");

const btnOpenLogin = document.getElementById("btn-open-login");
const btnOpenSignup = document.getElementById("btn-open-signup");
const btnShowFavs = document.getElementById("btn-show-favs");
const btnLogout = document.getElementById("btn-logout");
const loggedOutView = document.getElementById("logged-out-view");
const loggedInView = document.getElementById("logged-in-view");
const userDisplayName = document.getElementById("user-display-name");

// 초기화
document.addEventListener("DOMContentLoaded", () => {
  // 다크모드 초기화
  const btnThemeToggle = document.getElementById("btn-theme-toggle");
  const savedTheme = localStorage.getItem("hknu_food_theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (btnThemeToggle) btnThemeToggle.textContent = "☀️";
  }

  if (btnThemeToggle) {
    btnThemeToggle.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-mode");
      btnThemeToggle.textContent = isDark ? "☀️" : "🌙";
      localStorage.setItem("hknu_food_theme", isDark ? "dark" : "light");
    });
  }

  updateUserUI();
  renderRestaurants();
  setupEventListeners();
});

// 유저 UI 업데이트
function updateUserUI() {
  const user = getCurrentUser();
  if (user) {
    loggedOutView.style.display = "none";
    loggedInView.style.display = "flex";
    userDisplayName.textContent = user.name;
  } else {
    loggedOutView.style.display = "flex";
    loggedInView.style.display = "none";
  }
}

// 모달 제어
function openModal(isSignup = false) {
  authModal.classList.add("open");
  authModal.setAttribute("aria-hidden", "false");
  if (isSignup) {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
  } else {
    loginForm.style.display = "block";
    signupForm.style.display = "none";
  }
}

function closeModal() {
  authModal.classList.remove("open");
  authModal.setAttribute("aria-hidden", "true");
}

// 별점 데이터 계산 (기본 임의 평점 부여)
function getRestaurantRatingData(restId) {
  const ratings = getRatings(); // { restId: { userId: score } }
  
  // 기본 기본 평점 (아이디 기반으로 고정된 가상의 초기 평점 생성)
  let hash = 0;
  for (let i = 0; i < restId.length; i++) {
    hash = restId.charCodeAt(i) + ((hash << 5) - hash);
  }
  const baseRating = (4.0 + (Math.abs(hash) % 9) * 0.1).toFixed(1);
  const baseCount = 15 + (Math.abs(hash) % 30);

  let totalScore = parseFloat(baseRating) * baseCount;
  let count = baseCount;
  
  if (ratings[restId]) {
    const userScores = Object.values(ratings[restId]);
    userScores.forEach(score => {
      totalScore += score;
      count++;
    });
  }
  
  const avg = count > 0 ? (totalScore / count).toFixed(1) : baseRating;
  
  const user = getCurrentUser();
  const userRating = (user && ratings[restId] && ratings[restId][user.id]) ? ratings[restId][user.id] : 0;
  
  return { avg, count, userRating };
}

// 식당 목록 렌더링
function renderRestaurants() {
  const user = getCurrentUser();
  const favs = getFavorites();
  const userFavs = user ? (favs[user.id] || []) : [];

  const filtered = RESTAURANTS.filter(rest => {
    if (currentCategory !== "all" && rest.category !== currentCategory) {
      return false;
    }
    if (currentSearch) {
      const q = currentSearch.toLowerCase();
      const matchName = rest.name.toLowerCase().includes(q);
      const matchSub = rest.subCategory.toLowerCase().includes(q);
      if (!matchName && !matchSub) return false;
    }
    if (showFavOnly) {
      if (!userFavs.includes(rest.id)) return false;
    }
    return true;
  });

  resultCount.textContent = `총 ${filtered.length}개의 맛집`;
  restaurantGrid.innerHTML = "";

  if (filtered.length === 0) {
    restaurantGrid.innerHTML = `
      <div class="no-results">
        <p>🔍 조건에 맞는 식당이 없습니다.</p>
        <span style="font-size:0.9rem; color: #64748b;">다른 검색어나 카테고리를 선택해 보세요!</span>
      </div>
    `;
    return;
  }

  filtered.forEach(rest => {
    const isFav = userFavs.includes(rest.id);
    const ratingData = getRestaurantRatingData(rest.id);
    const mapUrl = getNaverMapSearchUrl(rest.name);
    
    const card = document.createElement("article");
    card.className = "card";
    
    let starsHtml = "";
    for (let i = 1; i <= 5; i++) {
      const activeClass = i <= ratingData.userRating ? "active" : "";
      starsHtml += `<button type="button" class="star-btn ${activeClass}" data-rest="${rest.id}" data-score="${i}" title="${i}점 주기">★</button>`;
    }

    card.innerHTML = `
      <div class="card__header">
        <div>
          <span class="card__cat">${rest.category} · ${rest.subCategory}</span>
          <h2 class="card__title">${rest.name}</h2>
        </div>
        <button type="button" class="card__fav-btn" data-rest="${rest.id}" title="${isFav ? '찜 해제' : '찜하기'}">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>

      <div class="card__body">
        <div class="card__distance">📍 한경국립대 인근 상권</div>

        <div class="rating-section">
          <div class="rating-summary">
            <div class="rating-avg">
              <span>⭐ ${ratingData.avg}</span>
              <span class="rating-count">(${ratingData.count}개 평가)</span>
            </div>
            ${user ? `<span style="font-size: 0.78rem; color: #475569;">내 평점: ${ratingData.userRating ? ratingData.userRating + '점' : '미평가'}</span>` : ''}
          </div>

          <div class="user-star-input">
            <span class="user-star-label">별점 남기기</span>
            <div class="stars-interactive">
              ${starsHtml}
            </div>
          </div>
        </div>

        <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--naver">
          <span>🟢 네이버 지도로 보기</span>
        </a>
      </div>
    `;

    restaurantGrid.appendChild(card);
  });
}

// 이벤트 리스너 설정
function setupEventListeners() {
  btnOpenLogin.addEventListener("click", () => openModal(false));
  btnOpenSignup.addEventListener("click", () => openModal(true));
  modalOverlay.addEventListener("click", closeModal);
  modalClose.addEventListener("click", closeModal);

  switchToSignup.addEventListener("click", (e) => {
    e.preventDefault();
    loginForm.style.display = "none";
    signupForm.style.display = "block";
  });

  switchToLogin.addEventListener("click", (e) => {
    e.preventDefault();
    signupForm.style.display = "none";
    loginForm.style.display = "block";
  });

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("signup-id").value.trim();
    const name = document.getElementById("signup-name").value.trim();
    const pw = document.getElementById("signup-pw").value;

    if (id.length < 3) {
      alert("아이디는 3자 이상 입력해주세요.");
      return;
    }

    const users = getUsers();
    if (users.find(u => u.id === id)) {
      alert("이미 존재하는 아이디입니다.");
      return;
    }

    const newUser = { id, name, pw };
    users.push(newUser);
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
    
    setCurrentUser(newUser);
    updateUserUI();
    closeModal();
    renderRestaurants();
    alert(`환영합니다, ${name}님! 회원가입이 완료되었습니다.`);
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("login-id").value.trim();
    const pw = document.getElementById("login-pw").value;

    const users = getUsers();
    const user = users.find(u => u.id === id && u.pw === pw);

    if (!user) {
      alert("아이디 또는 비밀번호가 일치하지 않습니다.");
      return;
    }

    setCurrentUser(user);
    updateUserUI();
    closeModal();
    renderRestaurants();
  });

  btnLogout.addEventListener("click", () => {
    setCurrentUser(null);
    showFavOnly = false;
    favOnlyCheckbox.checked = false;
    btnShowFavs.classList.remove("active");
    updateUserUI();
    renderRestaurants();
  });

  btnShowFavs.addEventListener("click", () => {
    showFavOnly = !showFavOnly;
    favOnlyCheckbox.checked = showFavOnly;
    btnShowFavs.classList.toggle("active", showFavOnly);
    renderRestaurants();
  });

  favOnlyCheckbox.addEventListener("change", (e) => {
    const user = getCurrentUser();
    if (e.target.checked && !user) {
      alert("찜 목록을 보려면 먼저 로그인해 주세요!");
      e.target.checked = false;
      openModal(false);
      return;
    }
    showFavOnly = e.target.checked;
    btnShowFavs.classList.toggle("active", showFavOnly);
    renderRestaurants();
  });

  categoryFilters.addEventListener("click", (e) => {
    if (e.target.classList.contains("cat-btn")) {
      document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      currentCategory = e.target.dataset.cat;
      renderRestaurants();
    }
  });

  searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value.trim();
    searchReset.style.display = currentSearch ? "block" : "none";
    renderRestaurants();
  });

  searchReset.addEventListener("click", () => {
    searchInput.value = "";
    currentSearch = "";
    searchReset.style.display = "none";
    renderRestaurants();
  });

  restaurantGrid.addEventListener("click", (e) => {
    const favBtn = e.target.closest(".card__fav-btn");
    const starBtn = e.target.closest(".star-btn");
    const user = getCurrentUser();

    if (favBtn) {
      if (!user) {
        alert("식당을 찜하려면 먼저 로그인해 주세요!");
        openModal(false);
        return;
      }
      const restId = favBtn.dataset.rest;
      const favs = getFavorites();
      let userFavs = favs[user.id] || [];

      if (userFavs.includes(restId)) {
        userFavs = userFavs.filter(id => id !== restId);
      } else {
        userFavs.push(restId);
      }
      favs[user.id] = userFavs;
      saveFavorites(favs);
      renderRestaurants();
    }

    if (starBtn) {
      if (!user) {
        alert("별점을 남기려면 먼저 로그인해 주세요!");
        openModal(false);
        return;
      }
      const restId = starBtn.dataset.rest;
      const score = parseInt(starBtn.dataset.score, 10);

      const ratings = getRatings();
      if (!ratings[restId]) {
        ratings[restId] = {};
      }
      
      if (ratings[restId][user.id] === score) {
        delete ratings[restId][user.id];
      } else {
        ratings[restId][user.id] = score;
      }

      saveRatings(ratings);
      renderRestaurants();
    }
  });
}
