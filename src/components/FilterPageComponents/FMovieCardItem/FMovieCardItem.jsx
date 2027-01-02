import React from 'react';

import styles from './FMovieCardItem.module.sass';

function FMovieCardItem (props) {
  return (
    <article className={styles.cardContainer}>
      <div className='imgContainer'>
        <img src='#' alt='#' />
      </div>
      <ul className='charactiristicsContainer'>
        <li className={styles.title}>movie name</li>
        <li>
          2014 <span className={styles.ageRaiting}>16+</span>
        </li>
        <li>Comedy</li>
        <li>USA</li>
        <li>Bred Pit</li>
      </ul>
    </article>
  );
}

export default FMovieCardItem;
