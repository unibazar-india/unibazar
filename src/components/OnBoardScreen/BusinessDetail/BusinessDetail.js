import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import FormField from '@/baseComponents/FormField/FormField';
import CustomButton from '@/baseComponents/CustomButton/CustomButton';

const BusinessDetail = ({ nxt, setBusinessInfo }) => {
  const dispatch = useDispatch();

  const validationSchema = Yup.object().shape({
    businessName: Yup.string().required('Business name is required'),
    type: Yup.string().required('Business type is required'),
    number: Yup.string()
      .required('Contact number is required')
      .matches(/^[0-9]+$/, 'Contact number must be numeric')
      .min(10, 'Contact number must be at least 10 digits')
      .max(10, 'Contact number must be at most 10 digits'),
  });

  const { control, handleSubmit, formState: { errors, isValid } } = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'all',
  });

  const onSubmit = (data) => {
    setBusinessInfo(prev => ({ ...prev, ...data }));
    nxt();
  };

  return (
    <div className="max-w-[600px] bg-gray-50 w-full max-md:mt-10 h-fit gap-0 flex flex-col items-center my-10 py-10 rounded-xl">
      <h1 className="text-[30px] font-bold text-center">Business Details</h1>
      <p className="text-[16px] text-[#8692a6] leading-[34px] font-normal text-center">
        For the purpose of industry regulation, your details are required.
      </p>
      
      <form className="flex flex-col mt-10 px-5 w-full max-w-[440px]" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="businessName"
          control={control}
          render={({ field }) => (
            <FormField
              {...field}
              type="text"
              fullWidth
              label="Business name"
              placeholder="Enter Business Name"
              error={errors.businessName?.message}
              variant="outlined"
              className="mb-4"
            />
          )}
        />

        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <FormField
              {...field}
              type="text"
              fullWidth
              label="Business type"
              placeholder="Enter Business Type"
              error={errors.type?.message}
              variant="outlined"
              className="mb-4"
            />
          )}
        />

        <Controller
          name="number"
          control={control}
          render={({ field }) => (
            <FormField
              {...field}
              type="text"
              label="Contact no"
              fullWidth
              placeholder="Enter Your Number"
              error={errors.number?.message}
              variant="outlined"
              className="mb-4"
            />
          )}
        />

        <div className="w-full flex justify-center mt-10">
        <CustomButton 
          type="submit"
          disabled={!isValid}
          fullWidth
          size="large"
          className="mt-5"
        >
          NEXT
        </CustomButton>
        </div>
      </form>
    </div>
  );
};

export default BusinessDetail;