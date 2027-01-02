import React from 'react';

import styles from './FMovieCardItem.module.sass';

function FMovieCardItem ({movie:{actors, ageRaiting, country, title, year, genres}}) {
  return (
    <article className={styles.cardContainer}>
      <div className='imgContainer'>
        <img src='#' alt='#' />
      </div>
      <ul className='charactiristicsContainer'>
        <li className={styles.title}>{title}</li>
        <li>
          {year} <span className={styles.ageRaiting}>{ageRaiting}</span>
        </li>
        <li>{genres.join(', ')}</li>
        <li>{country}</li>
        <li>{actors.join(', ')}</li>
      </ul>
    </article>
  );
}

export default FMovieCardItem;
