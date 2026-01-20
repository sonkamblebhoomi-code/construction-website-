'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HorizontalScrollerProps {
    children: React.ReactNode
    itemsPerView?: number
}

export function HorizontalScroller({ children, itemsPerView = 3 }: HorizontalScrollerProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [totalItems, setTotalItems] = useState(0)

    useEffect(() => {
        if (scrollContainerRef.current) {
            const items = scrollContainerRef.current.children.length
            setTotalItems(items)
        }
    }, [children])

    const scroll = (direction: 'left' | 'right') => {
        if (!scrollContainerRef.current) return

        const container = scrollContainerRef.current
        const itemWidth = container.scrollWidth / totalItems
        const scrollAmount = itemWidth * itemsPerView

        if (direction === 'left') {
            container.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
            setCurrentIndex(Math.max(0, currentIndex - itemsPerView))
        } else {
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
            setCurrentIndex(Math.min(totalItems - itemsPerView, currentIndex + itemsPerView))
        }
    }

    const totalPages = Math.ceil(totalItems / itemsPerView)
    const currentPage = Math.floor(currentIndex / itemsPerView)

    return (
        <div className="relative">
            {/* Navigation Buttons */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10">
                <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full bg-white shadow-lg hover:bg-gray-100"
                    onClick={() => scroll('left')}
                    disabled={currentIndex === 0}
                >
                    <ChevronLeft className="h-6 w-6" />
                </Button>
            </div>

            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10">
                <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full bg-white shadow-lg hover:bg-gray-100"
                    onClick={() => scroll('right')}
                    disabled={currentIndex >= totalItems - itemsPerView}
                >
                    <ChevronRight className="h-6 w-6" />
                </Button>
            </div>

            {/* Scrollable Container */}
            <div
                ref={scrollContainerRef}
                className="flex gap-6 overflow-x-hidden scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {children}
            </div>

            {/* Progress Bar */}
            <div className="flex gap-2 justify-center mt-6">
                {Array.from({ length: totalPages }).map((_, index) => (
                    <div
                        key={index}
                        className={`h-1 rounded-full transition-all duration-300 ${index === currentPage
                                ? 'bg-primary w-12'
                                : 'bg-gray-300 w-8'
                            }`}
                    />
                ))}
            </div>
        </div>
    )
}
