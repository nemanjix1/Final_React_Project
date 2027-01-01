const formatter=new Intl.NumberFormat("sr-RS",{
        style:"currency",
        currency:"RSD",
        minimumFractionDigits:0,
        maximumFractionDigits:0
     });

const formatPrice = (price) => {
 
      
  return formatter.format(price)

    }

export default formatPrice
