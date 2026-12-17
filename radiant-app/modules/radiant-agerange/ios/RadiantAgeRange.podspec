Pod::Spec.new do |s|
  s.name           = 'RadiantAgeRange'
  s.version        = '1.0.0'
  s.summary        = 'Faixa etaria declarada da Apple para o Radiant.'
  s.description    = 'Modulo Expo local minimo sobre DeclaredAgeRange, sem dependencia de terceiro.'
  s.author         = 'Radiant'
  s.homepage       = 'https://github.com/andersonsmelo/Radiant'
  s.platforms      = { :ios => '15.1' }
  s.source         = { git: '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'
  s.weak_frameworks = 'DeclaredAgeRange'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
    'SWIFT_COMPILATION_MODE' => 'wholemodule'
  }

  s.source_files = '**/*.{h,m,mm,swift,hpp,cpp}'
end
