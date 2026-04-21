import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const BookingForm = () => {
  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      date: '',
      time: '',
      guests: 1,
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required('Required'),
      lastName: Yup.string().required('Required'),
      email: Yup.string().email('Invalid email').required('Required'),
      date: Yup.date().required('Required'),
      time: Yup.string().required('Required'),
    }),
    onSubmit: (values) => {
      console.log('Form Data', values);
      alert('Reservation Confirmed!');
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} style={styles.form}>
      <h2 style={styles.heading}>Little Lemon Reservation</h2>
      
      <input 
        placeholder="First Name" 
        {...formik.getFieldProps('firstName')} 
        style={styles.input}
      />
      
      <input 
        placeholder="Last Name" 
        {...formik.getFieldProps('lastName')} 
        style={styles.input}
      />
      
      <input 
        placeholder="Email Address" 
        {...formik.getFieldProps('email')} 
        style={styles.input}
      />
      
      <label style={styles.label}>Select Date:</label>
      <input type="date" {...formik.getFieldProps('date')} style={styles.input}/>
      
      <label style={styles.label}>Select Time:</label>
      <select {...formik.getFieldProps('time')} style={styles.input}>
        <option value="">Choose Time</option>
        <option value="17:00">17:00</option>
        <option value="18:00">18:00</option>
        <option value="19:00">19:00</option>
      </select>

      <button type="submit" style={styles.button}>Confirm Now</button>
    </form>
  );
};

const styles = {
  form: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '10px', 
    maxWidth: '350px', 
    margin: '40px auto', 
    padding: '20px', 
    border: '1px solid #ccc', 
    borderRadius: '12px',
    fontFamily: 'Arial, sans-serif'
  },
  heading: { color: '#495E57', textAlign: 'center' },
  label: { fontSize: '14px', fontWeight: 'bold', marginTop: '5px' },
  input: { padding: '10px', borderRadius: '6px', border: '1px solid #ccc' },
  button: { 
    backgroundColor: '#F4CE14', 
    color: '#495E57', 
    padding: '12px', 
    border: 'none', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontWeight: 'bold',
    marginTop: '10px'
  }
};

export default BookingForm;