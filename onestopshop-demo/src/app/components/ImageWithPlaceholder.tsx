import Image, { ImageProps } from 'next/image'
import { useState } from 'react'

const ImageWithPlaceholder = (props: ImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    &lt;Image
      {...props}
      className={`${props.className} ${
        isLoaded ? 'animate-fadeIn' : 'animate-pulse'
      }`}
      alt={props.alt || ''}
      onLoadingComplete={() => setIsLoaded(true)}
    />
  )
}

export default ImageWithPlaceholder