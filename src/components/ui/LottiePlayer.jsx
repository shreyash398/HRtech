import React from 'react';
import Lottie from 'lottie-react';

const LottiePlayer = ({ animationData, url, className = '', height = 300, width = 300 }) => {
  const [data, setData] = React.useState(animationData);

  React.useEffect(() => {
    if (url && !animationData) {
      fetch(url)
        .then((res) => res.json())
        .then((json) => setData(json))
        .catch((err) => console.error('Error loading Lottie:', err));
    }
  }, [url, animationData]);

  if (!data) return <div style={{ height, width }} className="animate-pulse bg-surface-container rounded-3xl"></div>;

  return (
    <div style={{ height, width }} className={className}>
      <Lottie animationData={data} loop={true} />
    </div>
  );
};

export default LottiePlayer;
