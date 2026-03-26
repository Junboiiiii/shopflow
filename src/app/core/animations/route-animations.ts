import {
  trigger,
  transition,
  style,
  query,
  animate,
  group
} from '@angular/animations';

export const routeAnimations = trigger('routeAnimations', [
  transition('* <=> *', [
    query(':enter, :leave', [
      style({
        position: 'absolute',
        width: '100%',
        backfaceVisibility: 'hidden'
      })
    ], { optional: true }),

    group([
      query(':leave', [
        animate('400ms ease-in', style({
          opacity: 0,
          transform: 'perspective(1000px) rotateY(90deg) scale(0.9)'
        }))
      ], { optional: true }),

      query(':enter', [
        style({
          opacity: 0,
          transform: 'perspective(1000px) rotateY(-90deg) scale(0.9)'
        }),
        animate('400ms 200ms ease-out', style({
          opacity: 1,
          transform: 'perspective(1000px) rotateY(0deg) scale(1)'
        }))
      ], { optional: true })
    ])
  ])
]);