import React from 'react';
import PropTypes from 'prop-types';

interface ReviewProps {
  username: string;
  comment: string;
  rating: number;
}

const Review: React.FC<ReviewProps> = ({ username, comment, rating }) => {
  return (
    <div className="review p-4 bg-white shadow rounded mb-4">
      <div className="flex items-center mb-2">
        <span className="font-bold mr-2">{username}</span>
        <div className="flex">
          {[...Array(5)].map((_, index) => (
            <Icon
              key={index}
              name="star"
              color={index < rating ? 'gold' : 'gray'}
              size={16}
            />
          ))}
        </div>
      </div>
      <p>{comment}</p>
    </div>
  );
};

Review.propTypes = {
  username: PropTypes.string.isRequired,
  comment: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
};

export default Review;
