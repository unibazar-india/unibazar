import React, { useState, useEffect } from 'react';

import * as Yup from 'yup';
import getCountryList from 'react-select-country-list';
import { useDispatch, useSelector } from 'react-redux';
import { saveCredentials } from '../../../redux/slice/credentialSlice';
import FormField from '@/baseComponents/FormField/FormField';
import CustomButton from '@/baseComponents/CustomButton/CustomButton';
import { Button } from '@mui/material';

// Get the list of countries
const countries = getCountryList().getData();

const getInitialFormData = accountType => {
  if (accountType === 'myntra') {
    return {
      secret_key: '',
      merchant_id: '',
    };
  }

  return {
    sellerId: '',
    clientId: '',
    clientSecret: '',
    marketplace: '',
    refreshToken: '',
    region: 'IN',
  };
};

const CredentialDailog = ({ isOpen, onClose, title, content, businessInfo, accountKey, setFilledAccounts }) => {
  const dispatch = useDispatch();
  const userId = useSelector(state => state?.user?.user?.user?._id);

  const [formData, setFormData] = useState(getInitialFormData(accountKey));

  // Reset form when accountKey changes
  useEffect(() => {
    setFormData(getInitialFormData(accountKey));
  }, [accountKey]);

  const [errors, setErrors] = useState({});

  // const validationSchema = Yup.object().shape({
  //   ...(accountKey === 'amazon'
  //     ? {
  //         sellerId: Yup.string().required('Seller ID is required'),
  //         clientId: Yup.string().required('Client ID is required'),
  //         clientSecret: Yup.string().required('Client Secret is required'),
  //         marketplace: Yup.string().required('Marketplace is required'),
  //         refreshToken: Yup.string().required('Refresh Token is required'),
  //         region: Yup.string().required('Region is required'),
  //       }
  //     : (accountkey==='flipkart')?{
  //       secret_key: Yup.string().required('Secret Key is required'),
  //       merchant_id: Yup.string().required('Merchant Id is required'),
  //     }:{
  //         secret_key: Yup.string().required('Secret Key is required'),
  //         merchant_id: Yup.string().required('Merchant Id is required'),
  //       }),
  // });
  const validationSchema = Yup.object().shape({
    ...(accountKey === 'amazon'
      ? {
          sellerId: Yup.string().required('Seller ID is required'),
          clientId: Yup.string().required('Client ID is required'),
          clientSecret: Yup.string().required('Client Secret is required'),
          marketplace: Yup.string().required('Marketplace is required'),
          refreshToken: Yup.string().required('Refresh Token is required'),
          region: Yup.string().required('Region is required'),
        }
      :  accountKey === 'myntra'
      ? {
          partner_id: Yup.string().required('Partner ID is required'),
          access_token: Yup.string().required('Access Token is required'),
          store_code: Yup.string().required('Store Code is required'),
        }
      : {
          // Default schema for other platforms
          secret_key: Yup.string().required('Secret Key is required'),
          merchant_id: Yup.string().required('Merchant ID is required'),
        }),
  });
  

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // Validate form data
      await validationSchema.validate(formData, { abortEarly: false });

      const FullBusinessInfo = { ...businessInfo, id: userId, [accountKey]: { ...formData } };
      dispatch(saveCredentials(FullBusinessInfo)).then(res => {
        if (res.payload.success) {
          setFilledAccounts(prev => ({ ...prev, [accountKey]: true }));
          setFormData(getInitialFormData(accountKey));
          onClose();
        }
      });
    } catch (error) {
      if (error.inner) {
        const newErrors = {};
        error.inner.forEach(err => {
          newErrors[err.path] = err.message;
        });
        setErrors(newErrors);
      }
      console.error('Error saving credentials:', error);
    }
  };

  function redirectToFlipkartOAuth() {
    const url = "https://api.flipkart.net/oauth-service/oauth/authorize?client_id=4550a67b03b6698378421141826920304488&redirect_uri=https://www.unibazar.in/&response_type=code&scope=Seller_Api&state=c799bc4ad961a910b706b7ed119c29cc";
  
    // Open the URL in a new tab
    window.open(url, '_blank');
    onClose();

  }
  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4 z-50'>
      <div className='bg-white rounded-lg p-6 w-full max-w-[500px] gap-4 flex flex-col max-h-[90vh] overflow-y-auto'>
        <div className='w-full flex flex-col justify-center items-center mb-4'>
          <h2 className='text-xl font-bold'>{title}</h2>
          <p className='mt-2 text-center'>{content}</p>
        </div>

        <form className='w-full flex flex-col gap-4' onSubmit={handleSubmit}>
          {accountKey == 'myntra' ? (
            <>
              <FormField
                name='sellerId'
                type='text'
                label='Seller ID'
                placeholder='Enter Seller ID'
                value={formData.sellerId}
                onChange={handleChange}
                error={errors.sellerId}
                fullWidth
                variant='outlined'
              />

              <FormField
                name='clientId'
                type='text'
                label='Client ID'
                placeholder='Enter Client ID'
                value={formData.clientId}
                onChange={handleChange}
                error={errors.clientId}
                fullWidth
                variant='outlined'
              />

              <FormField
                name='clientSecret'
                type='text'
                label='Client Secret'
                placeholder='Enter Client Secret'
                value={formData.clientSecret}
                onChange={handleChange}
                error={errors.clientSecret}
                fullWidth
                variant='outlined'
              />

              <FormField
                name='marketplace'
                type='text'
                label='Marketplace'
                placeholder='Enter Marketplace'
                value={formData.marketplace}
                onChange={handleChange}
                error={errors.marketplace}
                fullWidth
                variant='outlined'
              />

              <FormField
                name='refreshToken'
                type='text'
                label='Refresh Token'
                placeholder='Enter Refresh Token'
                value={formData.refreshToken}
                onChange={handleChange}
                error={errors.refreshToken}
                fullWidth
                variant='outlined'
              />

              <FormField
                name='region'
                type='select'
                label='Region'
                placeholder='Select Region'
                value={formData.region}
                onChange={handleChange}
                error={errors.region}
                fullWidth
                variant='outlined'
                options={countries.map(country => ({
                  value: country.value,
                  label: country.label,
                }))}
              />
            </>
          ) : accountKey==="flipkart"?
          <>
          <Button variant='contained' onClick={redirectToFlipkartOAuth}>
            Connect Flipkart Account
          </Button>
          </>: (
            <>
              <FormField
                name='secret_key'
                type='text'
                label='Secret Key'
                placeholder='Enter Secret Key'
                value={formData.secret_key}
                onChange={handleChange}
                error={errors.secret_key}
                fullWidth
                variant='outlined'
              />
              <FormField
                name='merchant_id'
                type='text'
                label='Merchant Id'
                placeholder='Enter Merchant Id'
                value={formData.merchant_id}
                onChange={handleChange}
                error={errors.merchant_id}
                fullWidth
                variant='outlined'
              />
            </>
          )}

          <div className='flex justify-end items-center gap-3 mt-4 pt-2 border-t'>
            {accountKey!=="flipkart"&&
          <>
          
            <CustomButton type='button' variant='outlined' onClick={onClose} size='small' fullWidth={false}>
              Close
            </CustomButton>
            <CustomButton type='submit' size='small' fullWidth={false} className='primary'>
              Save
            </CustomButton>
          </>
        }
          </div>
        </form>
      </div>
    </div>
  );
};

export default CredentialDailog;
