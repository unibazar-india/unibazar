# UniBazar Project Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Base Components](#base-components)
3. [Theme System](#theme-system)
4. [Project Structure](#project-structure)
5. [Common Patterns](#common-patterns)

## Project Overview
UniBazar is a multi-platform e-commerce management system that allows sellers to:
- Manage products across different marketplaces (Amazon, Myntra, Meesho)
- Track orders and sales
- View analytics and reports
- Handle customer support
- Manage business credentials

## Base Components

### CustomButton

### CustomTextField

import CustomButton from '@/baseComponents/CustomButton/CustomButton';
// Usage
<CustomButton
type="submit"
variant="outlined" // outlined, contained
size="small" // small, medium, large
fullWidth={false}
className="primary" // primary, secondary
onClick={() => {}}
>
Button Text
</CustomButton>

### CustomTextField

import CustomTextField from '@/baseComponents/CustomTextField/CustomTextField';
// Usage
<CustomTextField
label="Field Label"
placeholder="Enter value..."
value={value}
onChange={(e) => setValue(e.target.value)}
error={error}
helperText="Error message"
multiline={false}
rows={4} // for multiline
fullWidth
variant="outlined" // outlined, standard
className="custom-class"
/>


### FormField

import FormField from '@/baseComponents/FormField/FormField';
// Usage with React Hook Form
<Controller
name="fieldName"
control={control}
render={({ field }) => (
<FormField
{...field}
type="text" // text, select, textarea
label="Field Label"
placeholder="Enter value"
error={errors.fieldName?.message}
fullWidth
variant="outlined"
options={[]} // for select type
/>
)}
/>


## Theme System

### CustomTheme.js
The project uses a custom theme system defined in `src/theme/CustomTheme.js`:

palette: {
primary: {
main: '#08A9A0',
hover: '#057E77',
light: '#E3F8FF'
},
}


### Using Theme Colors

// In Tailwind classes
className="bg-[#08A9A0] hover:bg-[#057E77]"
// In MUI components
sx={{
backgroundColor: customTheme.palette.primary.main,
'&:hover': {
backgroundColor: customTheme.palette.primary.hover
}
}}


## Project Structure

src/
├── baseComponents/ # Reusable base components
├── components/ # Feature-specific components
│ ├── Dashboard/ # Dashboard related components
│ ├── common/ # Common components used across features
│ └── pricing/ # Pricing related components
├── pages/ # Next.js pages
├── redux/ # Redux store and slices
├── theme/ # Theme configuration
└── assets/ # Static assets


## Common Patterns

### Form Handling

// Using React Hook Form with Yup validation
const validationSchema = Yup.object().shape({
field: Yup.string().required('Field is required')
});
const {
control,
handleSubmit,
reset,
formState: { errors }
} = useForm({
resolver: yupResolver(validationSchema)
});
const onSubmit = (data) => {
// Handle form submission
};


### Redux Usage

// In components
const dispatch = useDispatch();
const data = useSelector(state => state.slice.data);
// Dispatching actions
dispatch(actionCreator(payload));



### Responsive Design

// Mobile first approach using Tailwind
className="w-full md:w-1/2 lg:w-1/3"


## Best Practices

1. Always use base components for consistency
2. Follow the established folder structure
3. Use custom theme colors
4. Implement proper form validation
5. Make components responsive
6. Use TypeScript interfaces where possible
7. Follow established naming conventions
8. Use proper error handling
9. Implement loading states
10. Write meaningful comments

## Common Issues & Solutions

1. Theme color not applying:
   - Ensure you're using `!important` for MUI overrides
   - Check if ThemeProvider is properly wrapped

2. Form validation not working:
   - Verify validation schema
   - Check if yupResolver is properly configured

3. Component styling inconsistencies:
   - Use base components
   - Follow theme guidelines
   - Use proper class ordering

## Contributing

1. Follow the established code style
2. Use meaningful commit messages
3. Create feature branches
4. Write documentation for new features
5. Test thoroughly before submitting PRs
