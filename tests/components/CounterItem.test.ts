import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount, VueWrapper } from '@vue/test-utils'
import CounterItem from '../../modules/counter/components/CounterItem.vue'
import type { Counter } from '../../modules/counter/types'

describe('CounterItem Component', () => {
  let wrapper: VueWrapper<any>
  let mockCounter: Counter

  beforeEach(() => {
    mockCounter = {
      id: 1,
      name: 'Test Counter',
      value: 10
    }
  })

  const createWrapper = (counter: Counter = mockCounter) => {
    return mount(CounterItem, {
      props: { counter }
    })
  }

  describe('Rendering', () => {
    beforeEach(() => {
      wrapper = createWrapper()
    })

    it('should render counter name', () => {
      expect(wrapper.find('.counter-name').text()).toBe('Test Counter')
    })

    it('should render counter value', () => {
      expect(wrapper.find('.counter-value').text()).toBe('10')
    })

    it('should render counter range', () => {
      expect(wrapper.find('.counter-range').text()).toBe('/ 20')
    })

    it('should render increment and decrement buttons', () => {
      expect(wrapper.find('.control-btn.increment').exists()).toBe(true)
      expect(wrapper.find('.control-btn.decrement').exists()).toBe(true)
    })

    it('should render delete button', () => {
      expect(wrapper.find('.delete-btn').exists()).toBe(true)
    })
  })

  describe('Counter Value Classes', () => {
    it('should apply zero class when value is 0', () => {
      const zeroCounter = { ...mockCounter, value: 0 }
      wrapper = createWrapper(zeroCounter)
      
      expect(wrapper.find('.counter-value.zero').exists()).toBe(true)
    })

    it('should apply low class when value is between 1-9', () => {
      const lowCounter = { ...mockCounter, value: 5 }
      wrapper = createWrapper(lowCounter)
      
      expect(wrapper.find('.counter-value.low').exists()).toBe(true)
    })

    it('should apply medium class when value is between 10-14', () => {
      const mediumCounter = { ...mockCounter, value: 12 }
      wrapper = createWrapper(mediumCounter)
      
      expect(wrapper.find('.counter-value.medium').exists()).toBe(true)
    })

    it('should apply high class when value is 15 or more', () => {
      const highCounter = { ...mockCounter, value: 18 }
      wrapper = createWrapper(highCounter)
      
      expect(wrapper.find('.counter-value.high').exists()).toBe(true)
    })
  })

  describe('Button States', () => {
    it('should disable decrement button when value is 0', () => {
      const zeroCounter = { ...mockCounter, value: 0 }
      wrapper = createWrapper(zeroCounter)
      
      const decrementBtn = wrapper.find('.control-btn.decrement')
      expect(decrementBtn.attributes('disabled')).toBeDefined()
    })

    it('should disable increment button when value is 20', () => {
      const maxCounter = { ...mockCounter, value: 20 }
      wrapper = createWrapper(maxCounter)
      
      const incrementBtn = wrapper.find('.control-btn.increment')
      expect(incrementBtn.attributes('disabled')).toBeDefined()
    })

    it('should enable both buttons when value is between 1-19', () => {
      const midCounter = { ...mockCounter, value: 10 }
      wrapper = createWrapper(midCounter)
      
      const incrementBtn = wrapper.find('.control-btn.increment')
      const decrementBtn = wrapper.find('.control-btn.decrement')
      
      expect(incrementBtn.attributes('disabled')).toBeUndefined()
      expect(decrementBtn.attributes('disabled')).toBeUndefined()
    })
  })

  describe('Events', () => {
    beforeEach(() => {
      wrapper = createWrapper()
    })

    it('should emit increment event when increment button is clicked', async () => {
      const incrementBtn = wrapper.find('.control-btn.increment')
      await incrementBtn.trigger('click')
      
      expect(wrapper.emitted('increment')).toBeTruthy()
      expect(wrapper.emitted('increment')![0]).toEqual([mockCounter.id])
    })

    it('should emit decrement event when decrement button is clicked', async () => {
      const decrementBtn = wrapper.find('.control-btn.decrement')
      await decrementBtn.trigger('click')
      
      expect(wrapper.emitted('decrement')).toBeTruthy()
      expect(wrapper.emitted('decrement')![0]).toEqual([mockCounter.id])
    })

    it('should not emit increment event when button is disabled', async () => {
      const maxCounter = { ...mockCounter, value: 20 }
      wrapper = createWrapper(maxCounter)
      
      const incrementBtn = wrapper.find('.control-btn.increment')
      await incrementBtn.trigger('click')
      
      expect(wrapper.emitted('increment')).toBeFalsy()
    })

    it('should not emit decrement event when button is disabled', async () => {
      const zeroCounter = { ...mockCounter, value: 0 }
      wrapper = createWrapper(zeroCounter)
      
      const decrementBtn = wrapper.find('.control-btn.decrement')
      await decrementBtn.trigger('click')
      
      expect(wrapper.emitted('decrement')).toBeFalsy()
    })
  })

  describe('Delete Functionality', () => {
    beforeEach(() => {
      wrapper = createWrapper()
      // Mock window.confirm
      vi.stubGlobal('confirm', vi.fn())
    })

    it('should emit delete event when delete button is clicked and confirmed', async () => {
      vi.mocked(window.confirm).mockReturnValue(true)
      
      const deleteBtn = wrapper.find('.delete-btn')
      await deleteBtn.trigger('click')
      
      expect(window.confirm).toHaveBeenCalledWith('¿Estás seguro de eliminar el contador "Test Counter"?')
      expect(wrapper.emitted('delete')).toBeTruthy()
      expect(wrapper.emitted('delete')![0]).toEqual([mockCounter.id])
    })

    it('should not emit delete event when delete is cancelled', async () => {
      vi.mocked(window.confirm).mockReturnValue(false)
      
      const deleteBtn = wrapper.find('.delete-btn')
      await deleteBtn.trigger('click')
      
      expect(window.confirm).toHaveBeenCalled()
      expect(wrapper.emitted('delete')).toBeFalsy()
    })
  })

  describe('Progress Bar', () => {
    it('should show correct progress width', () => {
      const counter = { ...mockCounter, value: 10 }
      wrapper = createWrapper(counter)
      
      const progressBar = wrapper.find('.progress-bar')
      expect(progressBar.attributes('style')).toContain('width: 50%') // 10/20 * 100 = 50%
    })

    it('should show 0% progress when value is 0', () => {
      const counter = { ...mockCounter, value: 0 }
      wrapper = createWrapper(counter)
      
      const progressBar = wrapper.find('.progress-bar')
      expect(progressBar.attributes('style')).toContain('width: 0%')
    })

    it('should show 100% progress when value is 20', () => {
      const counter = { ...mockCounter, value: 20 }
      wrapper = createWrapper(counter)
      
      const progressBar = wrapper.find('.progress-bar')
      expect(progressBar.attributes('style')).toContain('width: 100%')
    })
  })

  describe('High Value Styling', () => {
    it('should apply high-value class when counter value >= 15', () => {
      const highValueCounter = { ...mockCounter, value: 15 }
      wrapper = createWrapper(highValueCounter)
      
      expect(wrapper.find('.counter-item--high-value').exists()).toBe(true)
    })

    it('should not apply high-value class when counter value < 15', () => {
      const lowValueCounter = { ...mockCounter, value: 14 }
      wrapper = createWrapper(lowValueCounter)
      
      expect(wrapper.find('.counter-item--high-value').exists()).toBe(false)
    })
  })

  describe('Name Truncation', () => {
    it('should show full name when short', () => {
      const shortNameCounter = { ...mockCounter, name: 'Short' }
      wrapper = createWrapper(shortNameCounter)
      
      expect(wrapper.find('.counter-name').text()).toBe('Short')
    })

    it('should set title attribute for long names', () => {
      const longNameCounter = { ...mockCounter, name: 'This is a very long counter name' }
      wrapper = createWrapper(longNameCounter)
      
      const nameElement = wrapper.find('.counter-name')
      expect(nameElement.attributes('title')).toBe('This is a very long counter name')
    })
  })
})