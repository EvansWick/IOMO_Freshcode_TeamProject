import React from 'react'
import {Formik, Form, Field} from 'formik';
import {useEffect, useState} from 'react';
import filterPageSchema from '../../../utils/validationSchemas/FilterPageSchema';

import styles from './FPageForm.module.sass'




//// ПОШУКОВЕ ПОЛЕ
// Пошук відбувається лише за натискання enter або кнопки введення
// Якщо це поле пусте - пошук виконується за іншими фільтрами (і так для всього)
// Хрестиком можна скинути (і одразу оновити сітку фільмів)
// Як пошуковй результат треба використовувати обрізайни від зайвих пробілів рядок
// Поки користувач просто друкує цифри в полі пошуку всередині селекта — фільтр не спрацьовує,
//він застосовується лише по кліку (або Enter) на конкретний рік зі списку.
// Якщо згідно фільтрів не знайдено нічого

//// ЖАНРИ
// Виглядає як сітка: при натисканні підсвічується
// Можна вибрати декілька жанрів - відображаються фільми які мають всі обрані жанри
//і підлягають остальним фільтрам
// При натисканні на новий жанр оновлюється список фільмів

//// РІК ВИПУСКУ
// Фільтрується ВІД і ДО. Якщо щось з них не вказано - то цей параметр довільний і не враховується
// Являє собою випадаючий список з пошуком, після обрання пункту зі списку застосовується фільтр
// Випадаючі списки років ВІД і ДО працюють в парі і не пропонують років, які суперечать

// По дефолту має стояти "будь-який". У списку вибору він має бути першим

//// КРАЇНА ВИПУСКУ
// Селект, в якому є поле введення і список країн оновлюється при введенні кожної букви, після чого
//під цим селектом зявляється сітка обраних країн.
// Випадаючий список показує лише НЕ обрані вже країни. Ті які обрали, по id відфільтровує

//// ВІКОВИЙ РЕЙТИНГ
// Рейтинг обирається один зі списку селекта, випадаючого списку.
// Фільми фільтруються ДО вказаного рейтингу включно. (Якщо обрали рейтинг 16+ то відображаються
//фільми, які мають цей рейтинг і нижче?)
// Використовується об'єкт з властивостіми displayName і value, Де будуть записані
//екранне імя та значення для філтрації по величині (displayName: '6+', value: 6)
// Для 0+ value: 0. Тому треба додаткова перевірка

//// АКТОРИ та РЕЖИСЕРИ мають такі самі механіки як і вибір країни
// У список обраних будуть додавати ID, Щоб не прибирались однакові імена

// Все крім пошуку спричиняє миттєве оновлення списку фільмів.
// Доступна кнопка "Скинути фільтри". Лише коли у фільтрі щось є. Вона чистить ГЕТЬ УСІ поля
// При очищенні країни, актору, режисеру — вони мають повертатися у пошуковий список
///////////////
// Для РЕЖИСЕРІВ, АКТОРІВ та КРАЇН фільтрування як АБО той АБО той
///////////////
// Номер сторінки (для пагінації) при приміненні нового фільтру треба скидати до 1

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
              <Field name={'ageRating'} component={'select'}>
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