export const NumberList = ({ maxNumber }: { maxNumber: number }) => {
  const numbers = Array.from({ length: maxNumber }, (_, i) => i + 1)

  return (
    <div>
      {numbers.map(number => (
        <p key={number}>{number}</p>
      ))}
    </div>
  )
}
