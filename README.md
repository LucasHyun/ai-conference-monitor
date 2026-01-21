# AI Conference Deadline Monitor v1.3 📅

A beautiful, desktop-native dashboard to track upcoming Artificial Intelligence conference deadlines (CVPR, NeurIPS, ICML, AAAI, etc.).  
Features a minimal "Academic" aesthetic, real-time search, and persistent favorites.

![App Screenshot](https://via.placeholder.com/800x450.png?text=AI+Conference+Deadline+Monitor)
*(Replace this with an actual screenshot of your app)*

## ✨ Features

- **Auto-Updating Data**: Automatically scrapes and synchronizes with the latest deadline data from the community (Hugging Face AI Deadlines).
- **Persistent Favorites**: Star your target conferences to keep them pinned at the top. Favorites are saved even after restarting.
- **Search & Filter**: Instantly find conferences by name, location, or description.
- **Rich Metadata**: Displays location, landmarks, and AoE (Anywhere on Earth) timezone handling.
- **Academic Aesthetics**: Clean, distraction-free interface designed for researchers.

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- macOS (Recommended for the shell script, but works on Windows/Linux with manual adjustments)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/ai-conference-monitor.git
   cd ai-conference-monitor
   ```

2. Install dependencies:
   ```bash
   # Create a virtual environment (optional but recommended)
   python -m venv venv
   source venv/bin/activate
   
   # Install packages
   pip install -r requirements.txt
   ```

### Running the App

**Full Monitor Mode** (default):
```bash
./start_monitor.sh
```

**Widget Mode** (compact, minimal UI):
```bash
./start_widget.sh
```

Or run manually:

```bash
# Update local data first
python update_deadlines.py

# Launch the PyQt app
python app.py
```

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Custom Academic Theme), Vanilla JavaScript
- **Backend / Wrapper**: Python, PyQt6 (QtWebEngine)
- **Data Source**: Hugging Face AI Deadlines Repository (YAML)

---

# AI Conference Deadline Monitor (한국어) 🇰🇷

AI 학회 마감일(CVPR, NeurIPS, ICML 등)을 실시간으로 확인하고 관리할 수 있는 데스크탑 대시보드 애플리케이션입니다.  
연구자들을 위한 깔끔한 "Academic" 디자인과 즐겨찾기 기능을 제공합니다.

## ✨ 주요 기능

- **자동 데이터 업데이트**: 앱 실행 시 커뮤니티(Hugging Face)의 최신 학회 데이터를 자동으로 크롤링하여 동기화합니다.
- **즐겨찾기 저장**: 관심 있는 학회를 별표(★)하면 상단에 고정됩니다. 앱을 껐다 켜도 목록이 유지됩니다.
- **검색 기능**: 학회명, 개최지, 설명 등으로 즉시 검색할 수 있습니다.
- **상세 정보**: 개최 도시, 랜드마크, 남은 시간(초 단위 카운트다운)을 직관적으로 보여줍니다.
- **프리미엄 디자인**: 장시간 켜두어도 눈이 편안한 미니멀리스트/다크 테마를 지원합니다.

## 🚀 설치 및 실행

### 필수 사양

- Python 3.8 이상
- macOS (제공된 스크립트 기준, 윈도우/리눅스에서도 호환 가능)

### 설치 방법

1. 리포지토리 클론:
   ```bash
   git clone https://github.com/your-username/ai-conference-monitor.git
   cd ai-conference-monitor
   ```

2. 의존성 설치:
   ```bash
   # 가상 환경 생성 (권장)
   python -m venv venv
   source venv/bin/activate
   
   # 패키지 설치
   pip install -r requirements.txt
   ```

### 실행 방법

**전체 모니터 모드** (기본):
```bash
./start_monitor.sh
```

**위젯 모드** (컴팩트한 미니멀 UI):
```bash
./start_widget.sh
```

또는 수동으로 실행할 수 있습니다:

```bash
# 데이터 업데이트
python update_deadlines.py

# 앱 실행
python app.py
```

## 🛠️ 기술 스택

- **프론트엔드**: HTML5, CSS3, Vanilla JavaScript
- **앱 래퍼**: Python, PyQt6 (QtWebEngine)
- **데이터 소스**: Hugging Face AI Deadlines (YAML 파싱)

---

### License

This project is open source and available under the [MIT License](LICENSE).

## 📝 Changelog

### v1.1
- **Direct Links**: specific conference names and titles are now clickable links opening the official conference or submission page.
- **Improved Navigation**: Links now open in your default system browser (Chrome/Safari) instead of the internal view, preventing layout issues.

### v1.2
- **Acceptance Rates**: Now displays the last 3 years of acceptance rates (2023-2025) for major conferences directly on the dashboard cards.
- **Data Enrichment**: Improved data scraping to include acceptance statistics from multiple sources.

### v1.3
- **Widget Mode**: New compact widget mode (`start_widget.sh`) for minimal desktop display.
- **Enhanced UI/UX**: Improved spacing, visual hierarchy, and color scheme for better readability.
- **Better Deadline Display**: Clearer time formatting and countdown display.
- **Responsive Design**: Improved layout and responsive design across different screen sizes.
- **Visual Polish**: Enhanced conference information cards with better aesthetics.
