import { Input } from '@/components/ui/input'

export default function InputObject() {
  return (
    <Input
      aria-label="Username"
      name="username"
      defaultValue="ada"
      autoComplete="username"
      clearable
      clearLabel="Clear username"
      parts={{ control: { className: 'username-box' } }}
      onChange={(event) => console.log(event.target.value)}
    />
  )
}
