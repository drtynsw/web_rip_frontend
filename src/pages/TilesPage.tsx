import { useEffect } from 'react'
import type { FC } from 'react'
import { Alert, Badge, Col, Row, Spinner } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { AttackVectorCard } from '../components/AttackVectorCard'
import { YearFilter } from '../components/YearFilter'
import { ROUTES } from '../Routes'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  deleteAttackVector, getAttackVectorsList, resetFilter, setFilterYear, toggleLike,
} from '../store/attackVectorsSlice'
import type { AttackVector } from '../modules/types'

export const TilesPage: FC = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { filterYear, list, loading, isMock, pendingIds, error } = useAppSelector((state) => state.attackVectors)
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated)

  useEffect(() => {
    dispatch(getAttackVectorsList())
  }, [dispatch, isAuthenticated])

  const handleSearch = () => dispatch(getAttackVectorsList())
  const handleReset = () => {
    dispatch(resetFilter())
    dispatch(getAttackVectorsList())
  }
  const handleDelete = (v: AttackVector) => {
    if (window.confirm(`Удалить «${v.title}»?`)) dispatch(deleteAttackVector(v.id))
  }

  return (
    <div className="tiles-page">
      <h1>
        Векторы атак
        {isMock && <Badge bg="secondary" className="mock-badge">демо-данные</Badge>}
      </h1>
      <YearFilter
        value={filterYear}
        onChange={(value) => dispatch(setFilterYear(value))}
        onSearch={handleSearch}
        onReset={handleReset}
        loading={loading}
      />

      {error && <Alert variant="danger" className="py-2">{error}</Alert>}
      {loading && <div className="loader"><Spinner animation="border" variant="primary" /></div>}
      {!loading && !error && !list.length && <p className="tiles-empty">Ничего не найдено на выбранный год.</p>}
      {/* колонки: телефон — 2, планшет (≥768px) — 3, ПК (≥1200px) — 4 */}
      {!loading && !!list.length && (
        <Row xs={2} md={3} xl={4} className="g-2 g-md-3">
          {list.map((v) => (
            <Col key={v.id}>
              <AttackVectorCard
                vector={v}
                onClick={(id) => navigate(`${ROUTES.FEED}/${id}`)}
                canAct={isAuthenticated && !isMock}
                pending={pendingIds.includes(v.id)}
                onLike={(vector) => dispatch(toggleLike(vector))}
                onDelete={handleDelete}
              />
            </Col>
          ))}
        </Row>
      )}
    </div>
  )
}
