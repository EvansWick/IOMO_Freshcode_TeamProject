import React from 'react'
import {Formik, Form, Field} from 'formik';
import {useEffect, useState} from 'react';
import filterPageSchema from '../../../utils/validationSchemas/FilterPageSchema';

import styles from './FPageForm.module.sass'

function FPageForm(props) {
   const [filterConfig, setFilterConfig] = useState({
    title: '',
    yearAfter: 0,
    yearBefore: 0,
    country: [],
    directors: [],
    genres: [],
    ageRating: '',
    actors: [],
  });

  useEffect(() => {
    setFilterConfig(prevstate => {
      console.log(prevstate);
      return {...prevstate, ...props};
    });
  }, []);

  const initialFormikState = {
    // Продумати фільтрацію
    title: '',
    yearAfter: '',
    yearBefore: '',
    country: '',
    directors: '',
    genres: '',
    ageRating: '',
    actors: '',
  };
  return (
    <section className={styles.pageContainer}>
      <Formik
        initialValues={initialFormikState}
        validationSchema={filterPageSchema}
        onSubmit={() => {}}
      >
        <Form className={styles.form}>
          <label className={styles.formTitleRow}>
            <span className={styles.formTitle}>Фільтри</span>
            <button type='reset' className={styles.formResetBtn}>
              Скинути фільтри
            </button>
          </label>
          <article className={styles.formSettingsContainer}>
            <div className={styles.formLabelRow}>
              <label className={styles.formLabel}>
                <span className={styles.formLabelRowTitle}>Рік випуску</span>
                <Field name={'yearAfter'} component={'select'}>
                  <option value='2022'>2022</option>
                  <option value='2023'>2023</option>
                  <option value='2024'>2024</option>
                  <option value='2025'>2025</option>
                </Field>
              </label>
              <label className={styles.formLabel}>
                <Field name={'yearBefore'} component={'select'}>
                  <option value='2022'>2022</option>
                  <option value='2023'>2023</option>
                  <option value='2024'>2024</option>
                  <option value='2025'>2025</option>
                </Field>
              </label>
            </div>
            <label className={styles.formLabelRow}>
              <span className={styles.formLabelRowTitle}>Жанри</span>
              <Field name={'genres'} component={'select'}>
                <option value='none'>Всі</option>
                <option value='horror'>хорори</option>
                <option value='action'>екшен</option>
                <option value='triller'>триллери</option>
              </Field>
              <ul className={styles.formLabelRowSelectedItemsList}>
                <li className={styles.formLabelRowSelectedItem}>item1</li>
                <li className={styles.formLabelRowSelectedItem}>item2</li>
                <li className={styles.formLabelRowSelectedItem}>item3</li>
              </ul>
            </label>
            <label className={styles.formLabelRow}>
              <span className={styles.formLabelRowTitle}>Країна випуску</span>
              <Field name={'country'} component={'select'}>
                <option value='none'>Всі</option>
                <option value='usa'>США</option>
                <option value='ukraine'>Україна</option>
                <option value='britan'>Британія</option>
              </Field>
              <ul className={styles.formLabelRowSelectedItemsList}>
                <li className={styles.formLabelRowSelectedItem}>item1</li>
                <li className={styles.formLabelRowSelectedItem}>item2</li>
                <li className={styles.formLabelRowSelectedItem}>item3</li>
              </ul>
            </label>
            <label className={styles.formLabelRow}>
              <span className={styles.formLabelRowTitle}>Віковий рейтинг</span>
              <Field name={'ageRaiting'} component={'select'}>
                <option value='none'>Всі</option>
                <option value='16'>16 і нижче</option>
                <option value='18'>18 і нижче</option>
                <option value='12'>12 і нижче</option>
              </Field>
            </label>
            <label className={styles.formLabelRow}>
              <span className={styles.formLabelRowTitle}>Актори</span>
              <Field name={'actors'} component={'select'}>
                <option value='none'>Всі</option>
                <option value='actor1'>actor1</option>
                <option value='actor2'>actor2</option>
                <option value='actor3'>actor3</option>
              </Field>
              <ul className={styles.formLabelRowSelectedItemsList}>
                <li className={styles.formLabelRowSelectedItem}>item1</li>
                <li className={styles.formLabelRowSelectedItem}>item2</li>
                <li className={styles.formLabelRowSelectedItem}>item3</li>
              </ul>
            </label>
            <label className={styles.formLabelRow}>
              <span className={styles.formLabelRowTitle}>Режисери</span>
              <Field name={'directors'} component={'select'}>
                <option value='none'>Всі</option>
                <option value='director1'>director1</option>
                <option value='director2'>director2</option>
                <option value='director3'>director3</option>
              </Field>
              <ul className={styles.formLabelRowSelectedItemsList}>
                <li className={styles.formLabelRowSelectedItem}>item1</li>
                <li className={styles.formLabelRowSelectedItem}>item2</li>
                <li className={styles.formLabelRowSelectedItem}>item3</li>
              </ul>
            </label>
          </article>
        </Form>
      </Formik>
    </section>
  );
}

export default FPageForm