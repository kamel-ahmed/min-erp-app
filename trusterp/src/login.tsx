import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardBody } from '@heroui/card'
import { Icon } from '@iconify/react'
import { createRoot } from 'react-dom/client'
import { Input } from '@heroui/input'
import { Checkbox } from '@heroui/checkbox'
import { Button } from '@heroui/button'
import './index.css'
import { FrappeProvider, useFrappeAuth } from 'frappe-react-sdk'
function Login() {
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [rememberMe, setRememberMe] = React.useState(false)
  const [showPassword, setShowPassword] = React.useState(false)
  const { login, currentUser } = useFrappeAuth()
  const [isError, setIsError] = React.useState<any>()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login({ username: email, password })
    } catch (e) {
      setIsError(e)
    } finally {
      setLoading(false)
    }
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  if (currentUser) {
    window.location.href = '/trusterp'
    return
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Left side - Image */}
      <div className="hidden lg:block lg:w-1/2 xl:w-3/5 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src="https://img.heroui.chat/image/dashboard?w=1200&h=900&u=erp-system-123"
            alt="ERP System Dashboard"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        </motion.div>

        <div className="absolute bottom-0 left-0 p-8 text-white z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h1 className="text-3xl font-semibold mb-2">
              Enterprise Resource Planning
            </h1>
            <p className="text-white/80 max-w-md">
              Streamline your business operations with our comprehensive ERP
              solution.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right side - Login form */}
      <div className="w-full lg:w-1/2 xl:w-2/5 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md"
        >
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <Icon icon="lucide:layers" className="text-primary text-2xl" />
              <h1 className="text-2xl font-semibold">ERP System</h1>
            </div>
            <p className="text-default-500">Sign in to access your dashboard</p>
          </div>

          <Card shadow="sm" className="p-2">
            <CardBody className="p-6">
              <form onSubmit={handleLogin} className="space-y-5">
                <Input
                  label="Username / Email"
                  placeholder="Enter your email"
                  value={email}
                  onValueChange={setEmail}
                  variant="bordered"
                  radius="sm"
                  startContent={
                    <Icon
                      icon="lucide:mail"
                      className="text-default-400 text-sm"
                    />
                  }
                  isRequired
                />

                <Input
                  label="Password"
                  placeholder="Enter your password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onValueChange={setPassword}
                  variant="bordered"
                  radius="sm"
                  startContent={
                    <Icon
                      icon="lucide:lock"
                      className="text-default-400 text-sm"
                    />
                  }
                  endContent={
                    <Button
                      type="button"
                      isIconOnly
                      disableRipple
                      variant="light"
                      onPress={togglePasswordVisibility}
                    >
                      <Icon
                        icon={showPassword ? 'lucide:eye-off' : 'lucide:eye'}
                        className="text-default-400 text-sm cursor-pointer"
                      />
                    </Button>
                  }
                  isRequired
                />

                <div className="flex items-center justify-between">
                  <Checkbox
                    size="sm"
                    isSelected={rememberMe}
                    onValueChange={setRememberMe}
                  >
                    Remember me
                  </Checkbox>

                  <Button
                    variant="light"
                    color="primary"
                    size="sm"
                    className="p-0"
                  >
                    Forgot password?
                  </Button>
                </div>

                <Button
                  type="submit"
                  color={isError ? 'danger' : 'primary'}
                  className="w-full"
                  isLoading={loading}
                >
                  {isError ? isError.message : 'Login'}
                </Button>
              </form>
            </CardBody>
          </Card>

          <div className="mt-6 text-center text-default-500 text-sm">
            Don't have an account?{' '}
            <Button variant="light" color="primary" className="p-0">
              Contact your administrator
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(
  <FrappeProvider enableSocket={false}>
    <Login />
  </FrappeProvider>
)
