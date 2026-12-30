import {useState, useEffect} from 'react'

const useScreenType = () => {
  const [screenType, setScreenType] = useState(getScreenType)
   function getScreenType() {
    if (window.innerWidth < 500) return 'mobile'
    if (window.innerWidth < 750) return 'tablet'
    return 'desktop'
  }
   useEffect(() => {
      const handleResize = () => setScreenType(getScreenType())
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }, [])
    return screenType
}
 
export default useScreenType
