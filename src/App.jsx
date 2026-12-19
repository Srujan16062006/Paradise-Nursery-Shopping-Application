* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.landing-page {
  position: relative;
  width: 100vw;
  min-height: 100vh;
  background-color: #f8f8f8;
}

.background-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('https://pixabay.com');
  background-size: cover;
  background-position: center;
  filter: brightness(0.8);
}

.content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 40px;
  gap: 40px;
  backdrop-filter: blur(4px);
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
}

.landing_content {
  max-width: 450px;
  text-align: center;
}

.landing_content h1 {
  font-size: 48px;
  margin-bottom: 12px;
}

.landing_content p {
  font-size: 22px;
  margin-bottom: 24px;
}

.divider {
  width: 60px;
  height: 3px;
  background-color: #4caf50;
  margin: 16px auto;
}

.get-started-button {
  padding: 15px 30px;
  font-size: 20px;
  border: none;
  border-radius: 6px;
  background-color: #4caf50;
  color: white;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.get-started-button:hover {
  background-color: #45a049;
}

.aboutus_container {
  max-width: 650px;
}

.product-list-container {
  position: absolute;
  overflow-x: hidden;
  top: 100vh;
  left: 0;
  width: 100%;
  min-height: 100vh;
  background-color: rgba(255, 255, 255, 0.95);
  transition: top 0.5s ease;
  z-index: 2;
}

.product-list-container.visible {
  top: 0;
}
