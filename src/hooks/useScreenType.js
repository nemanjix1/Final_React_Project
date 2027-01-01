import {useState, useEffect} from 'react'


const useScreenType = () => {
  const [screenType, setScreenType] = useState(getScreenType)
   function getScreenType() {
    const styles=getComputedStyle(document.documentElement);
    const getBreakPoint=(breakpoint)=>{
      return parseFloat(styles.getPropertyValue(breakpoint))
    }
    if(window.innerWidth <= getBreakPoint('--breakpoint-small-mobile')) return 'smallMobile'
    if(window.innerWidth <= getBreakPoint('--breakpoint-mobile')) return 'mobile'
    if(window.innerWidth <= getBreakPoint('--breakpoint-tablet')) return 'tablet'
    if(window.innerWidth <= getBreakPoint('--breakpoint-small-desktop'))return 'smallDesktop'
    if(window.innerWidth <= getBreakPoint('--breakpoint-large-desktop')) return 'desktop'
    return 'largeDesktop'
  }
   useEffect(() => {
      const handleResize = () => setScreenType(getScreenType())
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }, [])
    return screenType
}
 
export default useScreenType
