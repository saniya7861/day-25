import Button from '@mui/material/Button';

export default function MyButton(props) {
  return <Button variant="contained">hello world {props.text}</Button>;
}
