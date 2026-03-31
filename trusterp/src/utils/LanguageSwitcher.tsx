import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { setLang } from '@/features/langSlice'
import { Switch } from '@heroui/switch'
import { Icon } from '@iconify/react/dist/iconify.js'
import { Tooltip } from '@heroui/tooltip'

const LanguageSwitcher = () => {
  const dispatch = useAppDispatch()
  const lang = useAppSelector((state) => state.lang.lang)

  return (
    <Tooltip
      content={`Switch to ${lang === 'en' ? 'arabic' : 'english'} mode`}
      placement="bottom"
    >
      <div className="flex items-center">
        <Switch
          isSelected={lang === 'ar'}
          onValueChange={() => dispatch(setLang(lang === 'en' ? 'ar' : 'en'))}
          size="sm"
          color="secondary"
          startContent={<Icon icon="material-symbols:translate-rounded" />}
          endContent={<Icon icon="mdi:abjad-arabic"/>}
        />
      </div>
    </Tooltip>
    // <div id="lang-wrapper">
    //   <Button
    //     isIconOnly
    //     variant="light"
    //     onPress={() => dispatch(setLang(lang === 'en' ? 'ar' : 'en'))}
    //   >
    //     {lang === 'en' ? <ArabicIcon /> : <EnglishIcon />}
    //   </Button>
    // </div>
  )
}

export default LanguageSwitcher
