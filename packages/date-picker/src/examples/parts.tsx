import { IconCalendar, IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { DatePicker, parseDate } from '@/components/ui/date-picker'
import { Field } from '@/components/ui/field'

export default function DatePickerParts() {
  return (
    <Field.Root>
      <Field.Label>Delivery date</Field.Label>
      <DatePicker.Root defaultValue={[parseDate('2026-03-14')]}>
        <DatePicker.Control>
          <DatePicker.Input />
          <DatePicker.Trigger aria-label="Open calendar">
            <IconCalendar />
          </DatePicker.Trigger>
        </DatePicker.Control>
        <DatePicker.Positioner>
          <DatePicker.Content>
            <DatePicker.View view="day">
              <DatePicker.ViewControl>
                <DatePicker.PrevTrigger aria-label="Previous month">
                  <IconChevronLeft />
                </DatePicker.PrevTrigger>
                <DatePicker.RangeText />
                <DatePicker.NextTrigger aria-label="Next month">
                  <IconChevronRight />
                </DatePicker.NextTrigger>
              </DatePicker.ViewControl>
              <DatePicker.Context>
                {(api) => (
                  <DatePicker.Table>
                    <DatePicker.TableHead>
                      <DatePicker.TableRow>
                        {api.weekDays.map((day) => (
                          <DatePicker.TableHeader key={day.long}>
                            {day.narrow}
                          </DatePicker.TableHeader>
                        ))}
                      </DatePicker.TableRow>
                    </DatePicker.TableHead>
                    <DatePicker.TableBody>
                      {api.weeks.map((week, index) => (
                        <DatePicker.TableRow key={index}>
                          {week.map((day) => (
                            <DatePicker.TableCell key={day.toString()} value={day}>
                              <DatePicker.TableCellTrigger>{day.day}</DatePicker.TableCellTrigger>
                            </DatePicker.TableCell>
                          ))}
                        </DatePicker.TableRow>
                      ))}
                    </DatePicker.TableBody>
                  </DatePicker.Table>
                )}
              </DatePicker.Context>
              <p>Deliveries arrive between 9:00 and 17:00.</p>
            </DatePicker.View>
          </DatePicker.Content>
        </DatePicker.Positioner>
      </DatePicker.Root>
    </Field.Root>
  )
}
