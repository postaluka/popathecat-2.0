import React, { useState, useEffect } from 'react';
import { Play, Shuffle, SkipForward, Calendar, ChevronDown } from 'lucide-react';

// Приклад структури відео (замініть на ваші реальні дані)
const videoLibrary = {

  2018: {
    3: [
      { id: 1, url: '/videos/2018/03/video.mp4', date: '2018-03-XX' },
      { id: 2, url: '/videos/2018/03/video (2).mp4', date: '2018-03-XX' },
    ],
  },

  2019: {
    2: [
      { id: 1, url: '/videos/2019/02/IMG_9065.mov', date: '2019-02-XX' },
    ],
    4: [
      { id: 1, url: '/videos/2019/04/IMG_4990.mov', date: '2019-04-XX' },
    ],
  },

};

const monthNames = {
  1: 'Січень', 2: 'Лютий', 3: 'Березень', 4: 'Квітень',
  5: 'Травень', 6: 'Червень', 7: 'Липень', 8: 'Серпень',
  9: 'Вересень', 10: 'Жовтень', 11: 'Листопад', 12: 'Грудень'
};

export default function VideoLibrary() {
  const [currentVideo, setCurrentVideo] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);
  const [availableVideos, setAvailableVideos] = useState([]);

  const years = Object.keys(videoLibrary).sort((a, b) => b - a);

  useEffect(() => {
    // При завантаженні показуємо випадкове відео
    playRandomVideo();
  }, []);

  useEffect(() => {
    // Оновлюємо список доступних відео при зміні року/місяця
    if (selectedYear && selectedMonth) {
      const videos = videoLibrary[selectedYear]?.[selectedMonth] || [];
      setAvailableVideos(videos);
      if (videos.length > 0) {
        setCurrentVideo(videos[0]);
      }
    } else if (selectedYear) {
      const allMonthVideos = Object.values(videoLibrary[selectedYear] || {}).flat();
      setAvailableVideos(allMonthVideos);
    } else {
      const allVideos = Object.values(videoLibrary).flatMap(year => 
        Object.values(year).flat()
      );
      setAvailableVideos(allVideos);
    }
  }, [selectedYear, selectedMonth]);

  const playRandomVideo = () => {
    const allVideos = Object.values(videoLibrary).flatMap(year => 
      Object.values(year).flat()
    );
    if (allVideos.length > 0) {
      const randomVideo = allVideos[Math.floor(Math.random() * allVideos.length)];
      setCurrentVideo(randomVideo);
      setSelectedYear(null);
      setSelectedMonth(null);
    }
  };

  const playRandomFromYear = () => {
    if (!selectedYear) return;
    const yearVideos = Object.values(videoLibrary[selectedYear] || {}).flat();
    if (yearVideos.length > 0) {
      const randomVideo = yearVideos[Math.floor(Math.random() * yearVideos.length)];
      setCurrentVideo(randomVideo);
    }
  };

  const playNextVideo = () => {
    if (availableVideos.length === 0) return;
    const currentIndex = availableVideos.findIndex(v => v.id === currentVideo?.id);
    const nextIndex = (currentIndex + 1) % availableVideos.length;
    setCurrentVideo(availableVideos[nextIndex]);
  };

  const handleYearSelect = (year) => {
    setSelectedYear(year);
    setSelectedMonth(null);
    setShowYearDropdown(false);
  };

  const handleMonthSelect = (month) => {
    setSelectedMonth(month);
    setShowMonthDropdown(false);
  };

  const availableMonths = selectedYear ? Object.keys(videoLibrary[selectedYear] || {}).sort((a, b) => a - b) : [];

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Popa The Cat
        </h1>

        {/* Відео плеєр */}
        {currentVideo && (
          <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 mb-8">
            <video
              key={currentVideo.id}
              controls
              autoPlay
              className="w-full aspect-video bg-black"
              src={currentVideo.url}
            />
          </div>
        )}

        {/* Список років */}
        <div className="bg-gray-50 rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Оберіть рік</h3>
          <div className="flex flex-wrap gap-3 mb-4">
            <button
              onClick={() => {
                setSelectedYear(null);
                setSelectedMonth(null);
              }}
              className={`px-4 py-2 rounded-lg transition-all font-medium ${
                !selectedYear
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-400'
              }`}
            >
              Всі роки
            </button>
            {years.map(year => (
              <button
                key={year}
                onClick={() => handleYearSelect(year)}
                className={`px-4 py-2 rounded-lg transition-all font-medium ${
                  selectedYear === year
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-400'
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          {/* Кнопки рандомних відео */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
            {selectedYear && (
              <button
                onClick={playRandomFromYear}
                className="flex items-center gap-2 px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all shadow-md font-medium"
              >
                <Shuffle size={20} />
                Рандомне відео з {selectedYear}
              </button>
            )}
            <button
              onClick={playRandomVideo}
              className="flex items-center gap-2 px-5 py-3 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition-all shadow-md font-medium"
            >
              <Shuffle size={20} />
              Рандомне відео зі всієї бібліотеки
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}