import React from 'react';
import './NewsPanel.css';

const newsItems = [
  {
    date: '2025.06.26',
    title: 'Unreal Fest Bali 2025で登壇しました'
  },
  {
    date: '2025.05.18',
    title: '丸紅が挑戦する次世代ファッションメタバースアプリ「WEAR GO LAND」をAlche Studioが開発'
  },
  {
    date: '2024.10.29',
    title: '博報堂DXメディアパートナーズとクリエイティブチーム「Re:IMAGINE」を結成'
  }
];

const NewsPanel = () => {
  return (
    <div className="news-panel">
      <div className="news-header">NEWS</div>
      
      <div className="news-list">
        {newsItems.map((item, index) => (
          <div key={index} className="news-item">
            <div className="news-date">{item.date}</div>
            <div className="news-title">{item.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsPanel;