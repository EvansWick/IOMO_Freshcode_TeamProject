import React, { useState } from 'react';
import { Field } from 'formik';


import styles from './FFilterItem.module.sass';


function FFilterItem ({itemName}) {
    const [country, srtCountry] = useState('none')

  return (
    <label className={styles.formLabelRow}>
      <span className={styles.formLabelRowTitle}>Країна випуску</span>
      <Field name={itemName} component={'select'}>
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
  );
}

const mapDispatchToProps = dispatch=> {
    
}

export default FFilterItem;
