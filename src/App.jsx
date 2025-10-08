import React, { useState, useEffect } from 'react';
import { Shuffle } from 'lucide-react';

// ========================================
// ✏️ ДОДАВАЙ ВІДЕО ТУТ!
// ========================================
// Формат: покласти відео в public/videos/РІК/МІСЯЦЬ/файл.mp4
// Потім додати рядок сюди:

const videoFiles = [
  // 2017
  '2017/02/2017-02-01.mp4',
  '2017/02/2017-02-02.mp4',
  '2017/02/2017-02-03.mp4',
  '2017/02/2017-02-04.mp4',
  '2017/02/2017-02-05.mp4',
  '2017/02/2017-02-06.mp4',
  '2017/02/2017-02-07.mp4',
  // '2017/02/2017-02-08.mp4',
  '2017/02/2017-02-09.mp4',
  '2017/02/2017-02-10.mp4',
  '2017/02/2017-02-11.mp4',
  '2017/02/2017-02-12.mp4',
  // '2017/02/2017-02-13.mp4',
  '2017/02/2017-02-14.mp4',
  '2017/02/2017-02-15.mp4',
  '2017/02/2017-02-16.mp4',
  '2017/02/2017-02-17.mp4',
  '2017/02/2017-02-18.mp4',
  '2017/02/2017-02-19.mp4', 
  '2017/02/2017-02-20.mp4',
  // '2017/02/2017-02-21.mp4',
  // '2017/02/2017-02-22.mp4',
  // '2017/02/2017-02-23.mp4',
  '2017/02/2017-02-24.mp4',
  '2017/02/2017-02-25.mp4',
  // '2017/02/2017-02-26.mp4',
  '2017/02/2017-02-27.mp4',
  '2017/02/2017-02-28.mp4',
  '2017/02/2017-02-29.mp4',
  '2017/02/2017-02-30.mp4',
  '2017/02/2017-02-31.mp4',
  '2017/02/2017-02-32.mp4',
  '2017/02/2017-02-33.mp4',
  '2017/02/2017-02-34.mp4',
  '2017/02/2017-02-35.mp4',
  '2017/02/2017-02-36.mp4',
  '2017/02/2017-02-37.mp4',
  '2017/02/2017-02-38.mp4',
  '2017/02/2017-02-39.mp4',

  // 2018

  

];

// ========================================
// Автоматична обробка (не чіпай це!)
// ========================================

function buildVideoLibrary(files) {
  const library = {};
  
  files.forEach((path, index) => {
    const match = path.match(/^(\d{4})\/(\d{2})\/(.+)$/);
    if (match) {
      const [, year, month, filename] = match;
      const monthNum = parseInt(month);
      
      if (!library[year]) library[year] = {};
      if (!library[year][monthNum]) library[year][monthNum] = [];
      
      // Витягуємо назву файлу без розширення
      const name = filename.replace(/\.(mp4|MP4|mov|MOV)$/, '').replace(/_/g, ' ');
      
      library[year][monthNum].push({
        id: index + 1,
        title: name,
        url: `/videos/${path}`,
        date: `${year}-${month}-15`
      });
    }
  });
  
  return library;
}

export default function VideoLibrary() {
  const [currentVideo, setCurrentVideo] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [availableVideos, setAvailableVideos] = useState([]);
  
  const videoLibrary = buildVideoLibrary(videoFiles);
  const years = Object.keys(videoLibrary).sort((a, b) => b - a);

  useEffect(() => {
    playRandomVideo();
  }, []);

  useEffect(() => {
    if (selectedYear) {
      const allMonthVideos = Object.values(videoLibrary[selectedYear] || {}).flat();
      setAvailableVideos(allMonthVideos);
    } else {
      const allVideos = Object.values(videoLibrary).flatMap(year => 
        Object.values(year).flat()
      );
      setAvailableVideos(allVideos);
    }
  }, [selectedYear]);

  const playRandomVideo = () => {
    const allVideos = Object.values(videoLibrary).flatMap(year => 
      Object.values(year).flat()
    );
    if (allVideos.length > 0) {
      const randomVideo = allVideos[Math.floor(Math.random() * allVideos.length)];
      setCurrentVideo(randomVideo);
      setSelectedYear(null);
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

  const handleYearSelect = (year) => {
    setSelectedYear(year);
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Popa The Cat
        </h1>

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

        <div className="bg-gray-50 rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Оберіть рік</h3>
          <div className="flex flex-wrap gap-3 mb-4">
            <button
              onClick={() => setSelectedYear(null)}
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

          {availableVideos.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Всього відео: {availableVideos.length}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}