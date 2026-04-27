import React from 'react';

function Section() {
  return (
    <div className="section">
      <h3>Картинка</h3>
      <img 
        src="https://avatars.mds.yandex.net/i?id=a8bd8ce54d222ffa7f906592176b58e69b5c797d-4231455-images-thumbs&n=13=Image" 
        alt="placeholder"
        style={{ width: '100%', maxWidth: '200px' }}
      />
    </div>
  );
}

export default Section;