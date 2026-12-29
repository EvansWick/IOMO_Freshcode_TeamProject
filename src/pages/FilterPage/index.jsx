import {connect} from 'react-redux';
import FPageForm from '../../components/FilterPageComponents/FPageForm/FPageForm';

import styles from './filterPage.module.sass';
import {
  updateFilters,
  resetFilters,
  setPage,
} from '../../store/slices/filterPageSlice';

function FilterPage (props) {
  return <section className={styles.serchSection}></section>;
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
