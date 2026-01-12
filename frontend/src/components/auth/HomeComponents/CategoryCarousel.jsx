import { Button } from '@/components/ui/button'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import React from 'react'

const category = [
    "Desserts","Dinner","Lunch","MultiCuisine","Japaneese cuisine"
]

function CategoryCarousel() {
  return (
    <div>
        <Carousel className="w-full max-w-xl mx-auto my-20">
            <CarouselContent>
                {
                    category.map((cat,index)=>(
                <CarouselItem className="md:basis-1/3 sm:basis-1/5 lg:basis-1/4">
                    <Button className="rounded-full outline bg-[#c0000093] hover:bg-[#c00000a9]">{cat}</Button>
                </CarouselItem>
                    ))
                }
            </CarouselContent>
            <CarouselPrevious/>
            <CarouselNext/>
        </Carousel>
    </div>
  )
}

export default CategoryCarousel