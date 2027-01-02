import {connect} from 'react-redux';
import FPageForm from '../../components/FilterPageComponents/FPageForm/FPageForm';

import styles from './filterPage.module.sass';
import {
  updateFilters,
  resetFilters,
  setPage,
} from '../../store/slices/filterPageSlice';

import data from '../../jsonServer/data/movies.json'


// Сторінка фільтрації складається з 3 секцій:
// Пошук_Назви, Форма_фільтрації, Сітка_відображення_фільмів + пагінація
// З трьох секцій, Форма_фільтрації - окремий компонент, який змінює головний стан
//об'єкта, за яким формується запит на сервер через чанку. Отриманий результат, 
//відображається в сітці фільмів.

const {movies} = data

function FilterPage (props) {
  console.log(movies);
  return (
    <article className={styles.pageContainer}>
      <section className={styles.serchSection}>
        <h1 className={styles.title}>Пошук фільму</h1>
        <input type="text" className={styles.searchFilmInput}/>
      </section>
      <section className={styles.mainSectionFiltersAndFilms}>
        <FPageForm />
        <section className={styles.filmsSection}>
          <div className={styles.filmsContainer}>
            films
          </div>
          <div className={styles.paginationContainer}>
            1, 2, 3 ...
          </div>
        </section>
      </section>
    </article>
  );
}

const mapStateToProps = state => state.filterPageSlice;

const mapDispatchToProps = dispatch => {
  return {
    dUpdateFilters: data => dispatch(updateFilters(data)),
    dResetFilters: () => dispatch(resetFilters()),
    dSetPage: data => dispatch(setPage(data)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(FilterPage);
